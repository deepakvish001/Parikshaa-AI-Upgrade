import sys
import heapq
import os
import threading


class Scheduler:
    def __init__(self, clock):
        pass  # TODO

    def after(self, delay, job):
        return 0

    def every(self, period, job):
        return 0

    def cancel(self, ticket):
        return False

    def next_due(self):
        return None

    def run_due(self):
        return 0


# ---- The program around your class. ----
def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class Clock:
    def __init__(self):
        self.time = 0

    def now(self):
        return self.time


def elsewhere(call):
    """Makes the call in another thread and waits for its answer."""
    answers = []
    thread = threading.Thread(target=lambda: answers.append(call()), daemon=True)
    thread.start()
    thread.join(1.0)
    if thread.is_alive():
        stuck()
    return answers[0]


def main():
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    clock = Clock()
    scheduler = Scheduler(clock)
    log = []
    word = {True: "yes", False: "no"}

    def plain(name):
        return lambda: log.append(name)

    def make(kind, name, extra):
        def bad():
            log.append(name)
            raise ValueError(name)

        def chain():
            log.append(f"{name}({elsewhere(lambda: scheduler.after(extra, plain(name + '-next')))})")

        def stop():
            log.append(f"{name}({word[elsewhere(lambda: scheduler.cancel(extra))]})")

        def nudge():
            log.append(name)
            log.append(f"{name}({elsewhere(scheduler.run_due)})")

        return {"bad": bad, "chain": chain, "stop": stop, "nudge": nudge}.get(kind, plain(name))

    for _ in range(int(input())):
        kind, *a = input().split()
        if kind == "tick":
            clock.time += int(a[0])
            log.clear()
            ran = scheduler.run_due()
            print(f"{ran}: {' '.join(log) or '-'}")
        elif kind == "next":
            due = scheduler.next_due()
            print("-" if due is None else due)
        elif kind == "cancel":
            print(word[scheduler.cancel(int(a[0]))])
        else:
            job = make(kind, a[-1], int(a[1]) if len(a) == 3 else 0)
            print(scheduler.every(int(a[0]), job) if kind == "every" else scheduler.after(int(a[0]), job))
    sys.stdout.flush()
    os._exit(0)


main()
