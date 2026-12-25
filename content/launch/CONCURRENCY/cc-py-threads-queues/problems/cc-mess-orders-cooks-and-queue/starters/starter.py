import os
import queue
import sys
import threading


def serve_all(waiters, cooks, q, cook):
    # TODO: your code here
    return 0


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.0)
    stuck()


def main():
    rows = sys.stdin.read().split("\n")
    w, cooks, m = map(int, rows[0].split())
    waiters = [[int(x) for x in rows[i].split()[1:]] for i in range(1, w + 1)]
    threading.stack_size(256 * 1024)
    guard = threading.Thread(target=watchdog, daemon=True)
    guard.start()
    threading.excepthook = lambda args: None
    q = queue.Queue(maxsize=m)
    made = []

    def cook(order):
        if order < 0:
            raise ValueError("cannot be made")
        made.append(order)

    failed = serve_all(waiters, cooks, q, cook)
    others = [t for t in threading.enumerate() if t is not guard and t is not threading.current_thread()]
    for t in others:
        t.join(0.3)
    running = sum(t.is_alive() for t in others)
    done = sorted(made)
    print(" ".join(map(str, done)) if done else "-")
    print(failed)
    print(q.unfinished_tasks)
    print(running)
    sys.stdout.flush()
    os._exit(0)


main()
