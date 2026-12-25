import ctypes
import os
import sys
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed

ctypes.CDLL(None).mallopt(-8, 1)  # one malloc arena: many threads in little memory
threading.stack_size(1 << 17)
board = threading.Condition()
active = []
total = [0, 1, 0]


def stuck():
    print("STUCK", flush=True)
    os._exit(0)


def check(coach):
    number, wear, minutes = coach
    gate = threading.Event()
    with board:
        active.append((minutes, number, wear, id(gate), gate))
        board.notify_all()
    if not gate.wait(3):
        stuck()
    if wear > 900:
        raise ValueError("door jammed")
    return f"{number} {'repair' if wear > 500 else 'ok'}"


def controller():
    n, k, _ = total
    for finished in range(n):
        with board:
            if not board.wait_for(lambda: len(active) >= min(k, n - finished), 2):
                stuck()
            job = min(active)
            active.remove(job)
        job[4].set()


def inspect_all(coaches, k, check):
    def safe(coach):
        try:
            return check(coach)
        except ValueError:
            return f"jammed {coach[0]}"

    with ThreadPoolExecutor(max_workers=k) as pool:
        report = []
        results = pool.map(check, coaches)
        try:
            for line in results:
                report.append(line)
        except ValueError:
            report.append(f"jammed {coaches[len(report)][0]}")
        return report


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    coaches = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    total[0], total[1] = n, k
    threading.Thread(target=controller, daemon=True).start()
    report = inspect_all(coaches, k, check)
    print("\n".join(report), flush=True)


main()
