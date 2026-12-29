import sys
import os
import threading
from collections import deque
from contextlib import contextmanager


class CameraPool:
    def __init__(self, cameras, cond):
        self._cond = cond
        self._free = deque(cameras)
        self._holder = {}

    def lend(self, person):
        with self._cond:
            while not self._free:
                self._cond.wait()
            camera = self._free.popleft()
            self._holder[camera] = person
            return camera

    def give_back(self, person, camera):
        with self._cond:
            if self._holder.get(camera) != person:
                return False
            del self._holder[camera]
            self._free.append(camera)
            self._cond.notify()
            return True

    @contextmanager
    def lent(self, person):
        camera = self.lend(person)
        try:
            yield camera
        finally:
            self.give_back(person, camera)

    def free(self):
        with self._cond:
            return list(self._free)


# ---- The program around your class. ----
class Blurred(Exception):
    pass


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class TurnCondition:
    """Works like threading.Condition, but woken threads go on one by one, when the program gives them a turn."""

    def __init__(self):
        self.lock = threading.RLock()
        self.asleep = []
        self.ready = []
        self.still = threading.Event()

    def acquire(self, *args):
        return self.lock.acquire(*args)

    def release(self):
        self.lock.release()

    def __enter__(self):
        self.lock.acquire()
        return self

    def __exit__(self, *args):
        self.lock.release()

    def wait(self, timeout=None):
        turn = threading.Event()
        state = self.lock._release_save()
        self.asleep.append(turn)
        self.still.set()
        turn.wait()
        self.lock._acquire_restore(state)
        return True

    def wait_for(self, predicate, timeout=None):
        while not (result := predicate()):
            self.wait()
        return result

    def notify(self, n=1):
        if not self.lock._is_owned():
            raise RuntimeError("cannot notify on un-acquired lock")
        self.ready.extend(self.asleep[:n])
        del self.asleep[:n]

    def notify_all(self):
        self.notify(len(self.asleep))

    def play(self, call):
        """Runs `call` in a thread of its own, then every woken thread, until all have ended or sleep."""

        def body():
            try:
                call()
            finally:
                self.still.set()

        self.step(threading.Thread(target=body, daemon=True).start)
        turns = 0
        while self.ready:
            turns += 1
            if turns > 5000:
                stuck()
            self.step(self.ready.pop(0).set)

    def step(self, go):
        self.still.clear()
        go()
        if not self.still.wait(1.5):
            stuck()


def main():
    q = int(input())
    names = input().split()
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    cond = TurnCondition()
    pool = CameraPool(names, cond)
    names.clear()
    said = []

    def shoot(person, end):
        try:
            with pool.lent(person) as camera:
                if end == "bad":
                    raise Blurred()
                end = "good"
        except Blurred:
            return f"{person}:{camera}:bad"
        return f"{person}:{camera}:good"

    def call(kind, a):
        try:
            if kind == "lend":
                answer = f"{a[0]}:{pool.lend(a[0])}"
            elif kind == "back":
                answer = {True: "yes", False: "no"}[pool.give_back(a[0], a[1])]
            else:
                answer = shoot(a[0], a[1])
        except Exception:
            answer = "error"
        said.append(answer)

    for _ in range(q):
        kind, *a = input().split()
        said.clear()
        if kind == "free":
            cameras = pool.free()
            said.extend(cameras)
            cameras.clear()
        else:
            cond.play(lambda: call(kind, a))
        print(" ".join(said) or "-")
    sys.stdout.flush()
    os._exit(0)


main()
