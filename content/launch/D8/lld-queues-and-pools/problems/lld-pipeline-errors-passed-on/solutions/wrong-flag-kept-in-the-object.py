import sys
import os
import queue
import threading


GOOD, SPOILT, BROKEN = "good", "spoilt", "broken"
END = None


class Pipeline:
    def __init__(self, stages, room):
        self._stages = list(stages)
        self._room = room
        self._stop = threading.Event()

    def run(self, items):
        stop = self._stop
        lines = [queue.Queue(self._room) for _ in range(len(self._stages) + 1)]
        crew = [threading.Thread(target=self._feed, args=(items, lines[0], stop))]
        for i, stage in enumerate(self._stages):
            crew.append(threading.Thread(target=self._work, args=(stage, lines[i], lines[i + 1], stop)))
        for thread in crew:
            thread.start()
        results, breakdown = [], None
        while (message := lines[-1].get()) is not END:
            kind, value = message
            if kind == BROKEN:
                breakdown = value
            else:
                results.append((kind == GOOD, value))
        for thread in crew:
            thread.join()
        if breakdown is not None:
            raise breakdown
        return results

    @staticmethod
    def _feed(items, out, stop):
        for item in items:
            if stop.is_set():
                break
            out.put((GOOD, item))
        out.put(END)

    @staticmethod
    def _work(stage, source, out, stop):
        broken = False
        while (message := source.get()) is not END:
            if broken:
                continue
            kind, value = message
            if kind == GOOD:
                try:
                    message = (GOOD, stage(value))
                except ValueError as error:
                    message = (SPOILT, error)
                except Exception as error:
                    message = (BROKEN, error)
            if message[0] == BROKEN:
                broken = True
                stop.set()
            out.put(message)
        out.put(END)


# ---- The program around your class. ----
def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class Breakdown(Exception):
    pass


class Watch:
    """Counts what is read and what the first stage has begun during one call of `run`."""

    def __init__(self, n, reach):
        self.n = n
        self.reach = reach
        self.read = self.begun = 0
        self.read_at_crash = None
        self.waited = self.far = False
        self.two = threading.Event()
        self.many = threading.Event()

    def source(self, items):
        for x in items:
            self.read += 1
            if self.read > self.reach:
                self.many.set()
            yield x

    def began(self, first, last):
        if first:
            self.begun += 1
            if self.begun >= min(2, self.n):
                self.two.set()
        if last and not self.waited:
            self.waited = True
            if not first:
                self.two.wait()
            if self.n > self.reach:
                self.far = self.many.wait(0.03)

    def crashed(self):
        if self.read_at_crash is None:
            self.read_at_crash = self.read

    def verdict(self):
        late = self.read_at_crash is not None and self.read - self.read_at_crash > self.reach
        return "yes" if self.far or late else "no"


def main():
    s, room, q = map(int, input().split())
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    ours = set(threading.enumerate())
    now = [None]

    def make(i, kind, k):
        def stage(x):
            now[0].began(i == 0, i == s - 1)
            if kind == "limit" and x > k:
                raise ValueError(f"over{k}")
            if kind == "crash" and x % k == 0:
                now[0].crashed()
                raise Breakdown(f"crash{k}")
            return x + k if kind == "add" else x * k if kind == "times" else x

        return stage

    stages = []
    for i in range(s):
        kind, k = input().split()
        stages.append(make(i, kind, int(k)))
    pipeline = Pipeline(stages, room)
    for _ in range(q):
        kind, *a = input().split()
        items = [int(x) for x in a] if kind == "run" else range(1, int(a[0]) + 1)
        watch = now[0] = Watch(len(items), (s + 2) * (room + 2))
        far = ""
        try:
            pairs = pipeline.run(watch.source(items))
            if kind == "run":
                said = " ".join(str(v) if ok else f"!{v}" for ok, v in pairs) or "-"
            else:
                good = sum(ok for ok, _ in pairs)
                said = f"good {good} spoilt {len(pairs) - good}"
        except Breakdown as error:
            said = f"broken {error}"
        except Exception:
            said = "error"
        if kind == "stream":
            far = f" far {watch.verdict()}"
        print(said + far)
        print("left", sum(t.is_alive() for t in threading.enumerate() if t not in ours))
    sys.stdout.flush()
    os._exit(0)


main()
