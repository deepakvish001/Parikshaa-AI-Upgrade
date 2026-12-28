import sys
import numpy as np


def let_in(held, left, prompt, need, limit):
    k = len(held)
    size = np.concatenate((held, prompt))
    more = np.concatenate((left, need))

    def look_ahead(count):
        if count == 0:
            return 0, 0
        order = np.argsort(-more[:count], kind="stable")
        ends = more[order]
        room = np.cumsum(size[order]) + np.arange(1, count + 1) * ends
        peak = room.max()
        return int(peak), int(ends[room == peak].min())

    low, high = 0, len(prompt)
    while low < high:
        mid = (low + high + 1) // 2
        if int(size[:k + mid].sum() + more[:k + mid].sum()) <= limit:
            low = mid
        else:
            high = mid - 1
    peak, when = look_ahead(k + low)
    return low, peak, when


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, q, limit = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = data[at:at + 2 * (k + q)].reshape(-1, 2)
        at += 2 * (k + q)
        got = let_in(rows[:k, 0].copy(), rows[:k, 1].copy(), rows[k:, 0].copy(), rows[k:, 1].copy(), limit)
        print("%d %d %d" % tuple(got))


main()
