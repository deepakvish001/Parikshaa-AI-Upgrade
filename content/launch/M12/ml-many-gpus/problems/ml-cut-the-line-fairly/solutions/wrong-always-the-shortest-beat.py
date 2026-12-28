import sys
import numpy as np


def sheds_for_orders(time, memory, belt, limit, most, orders):
    L = len(time)
    work = np.concatenate(([0], np.cumsum(time)))
    space = np.concatenate(([0], np.cumsum(memory)))
    before = np.concatenate(([0], belt[:-1]))
    load = (work[1:] - work[:-1, None] + before[:, None] + belt).astype(np.float64)
    first, last = np.indices((L, L))
    load[(space[1:] - space[:-1, None] > limit) | (first > last)] = np.inf
    best = load[0].copy()
    beats = [best[-1]]
    for k in range(2, min(most, L) + 1):
        ahead = np.concatenate(([np.inf], best[:-1]))
        best = np.maximum(ahead[:, None], load).min(axis=0)
        beats.append(best[-1])
    beats = np.array(beats)
    if not np.isfinite(beats).any():
        return np.zeros(len(orders), dtype=np.int64), np.full(len(orders), -1)
    finish = (orders[:, None] + np.arange(len(beats))) * beats
    at = np.full(len(orders), int(beats.argmin()))
    return at + 1, finish[np.arange(len(orders)), at].astype(np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        L, limit, most, q = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for size in (L, L, L, q):
            parts.append(data[at:at + size].copy())
            at += size
        sheds, finish = sheds_for_orders(parts[0], parts[1], parts[2], limit, most, parts[3])
        print("\n".join("%d %d" % (int(a), int(b)) for a, b in zip(sheds, finish)))


main()
