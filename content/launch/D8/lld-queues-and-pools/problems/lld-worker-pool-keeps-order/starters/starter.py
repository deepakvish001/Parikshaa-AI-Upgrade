import sys
import os
import queue
import threading
import time


class WorkerPool:
    def __init__(self, workers):
        pass  # TODO

    def run(self, jobs):
        return []

    def close(self):
        pass


# ---- The program around your class. ----
def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


def main():
    q, workers = map(int, input().split())
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    ours = set(threading.enumerate())
    crew = set()
    pool = WorkerPool(workers)

    def left():
        return sum(t.is_alive() for t in threading.enumerate() if t not in ours)

    def make(words, begun=None, hold=None):
        ended = [threading.Event() for _ in words]

        def job(i):
            crew.add(threading.current_thread())
            if begun and i == 0:
                begun.set()
            if hold and i == 0:
                hold.wait()
            try:
                if words[i][0] == "w":
                    ended[i + 1].wait()
                    time.sleep(0.001)
                if words[i][0] == "x":
                    raise ValueError("bad" + words[i][1:])
                return 2 * int(words[i].lstrip("w"))
            finally:
                ended[i].set()

        return [lambda i=i: job(i) for i in range(len(words))]

    def ask(jobs, out):
        try:
            pairs = pool.run(jobs)
        except RuntimeError:
            out.append("closed")
        except Exception:
            out.append("error")
        else:
            out.append(" ".join(str(v) if ok else f"!{v}" for ok, v in pairs) or "-")

    def both(first, second):
        one, two = [], []
        a, b = threading.Event(), threading.Event()
        callers = [threading.Thread(target=ask, args=(make(first, a, b), one)),
                   threading.Thread(target=ask, args=(make(second, b), two))]
        ours.update(callers)
        callers[0].start()
        while not a.wait(0.005) and callers[0].is_alive():
            pass
        callers[1].start()
        for caller in callers:
            caller.join()
        return "closed" if one == two == ["closed"] else f"{one[0]} / {two[0]}"

    for _ in range(q):
        kind, *words = input().split()
        if kind == "run":
            out = []
            ask(make(words), out)
            print(out[0])
        elif kind == "both":
            cut = words.index("/")
            print(both(words[:cut], words[cut + 1:]))
        else:
            pool.close()
            print("left", left())
    pool.close()
    print("extra", max(0, len(crew) - workers), "left", left())
    sys.stdout.flush()
    os._exit(0)


main()
