import os
import sys
import threading


def check_all(bundles, check):
    results = [None] * len(bundles)

    def work(i):
        results[i] = check(i, bundles[i])

    threads = [threading.Thread(target=work, args=(i,)) for i in range(len(bundles))]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return results


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


def main():
    rows = sys.stdin.read().split("\n")
    n = int(rows[0])
    bundles = [[int(w) for w in rows[i].split()[1:]] for i in range(1, n + 1)]
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    all_started = threading.Barrier(n)
    waiting = threading.Event()
    teachers = [None] * n
    real_join = threading.Thread.join

    def join(self, timeout=None):
        if threading.current_thread() is threading.main_thread():
            waiting.set()
        real_join(self, timeout)

    threading.Thread.join = join

    def check(i, marks):
        teachers[i] = threading.current_thread()
        try:
            all_started.wait(1.5)
        except threading.BrokenBarrierError:
            stuck()
        if i + 1 < n:
            real_join(teachers[i + 1], 2.0)
        else:
            waiting.wait(1.0)
        return sum(marks)

    result = list(check_all(bundles, check))
    print(" ".join(str(x) for x in result))
    print(sum(x for x in result if x is not None))
    sys.stdout.flush()
    os._exit(0)


main()
