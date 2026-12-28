import sys
import numpy as np


def read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least):
    n = len(zone)
    came = ms >= 0
    good = came & (ms <= deadline)
    lost = n - int(good.sum())
    times = np.sort(ms[came])
    tail = int(times[(95 * len(times) + 99) // 100 - 1]) if len(times) else 0
    old_off = np.abs(old - truth)[good]
    new_off = np.abs(new - truth)[good]
    old_err = float(np.abs(old - truth).mean()) if len(old_off) else 0.0
    new_err = float(new_off.mean()) if len(new_off) else 0.0
    count = np.bincount(zone[good], minlength=1)
    diff = np.bincount(zone[good], weights=new_off - old_off, minlength=1)
    enough = count >= least
    worst, gap = -1, 0.0
    if enough.any():
        gaps = np.where(enough, diff / np.maximum(count, 1), -np.inf)
        worst = int(np.argmax(gaps))
        gap = float(gaps[worst])
    if lost * 100 > lost_max * n:
        verdict = "LOST"
    elif tail > slow_max:
        verdict = "SLOW"
    elif new_err > old_err:
        verdict = "WORSE"
    elif worst >= 0 and gap > gap_max:
        verdict = "ZONE"
    else:
        verdict = "READY"
    return verdict, lost / n, tail, old_err, new_err, worst, gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, deadline, lost_max, slow_max, gap_max, least = map(int, data[at:at + 6])
        at += 6
        cols = np.array(data[at:at + 5 * n], dtype=np.int64).reshape(5, n)
        at += 5 * n
        print("%s %.6f %d %.6f %.6f %d %.6f" % read_shadow(*cols, deadline, lost_max, slow_max, gap_max, least))


main()
