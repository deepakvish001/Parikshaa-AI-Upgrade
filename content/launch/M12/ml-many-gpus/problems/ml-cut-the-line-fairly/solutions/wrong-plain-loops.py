import sys
import numpy as np


def sheds_for_orders(time, memory, belt, limit, most, orders):
    time, memory, belt = time.tolist(), memory.tolist(), belt.tolist()
    L = len(time)
    never = float("inf")
    best = [never] * L
    total = space = 0
    for j in range(L):
        total += time[j]
        space += memory[j]
        if space <= limit:
            best[j] = total + belt[j]
    beats = [best[-1]]
    for k in range(2, min(most, L) + 1):
        new = [never] * L
        for j in range(k - 1, L):
            load = belt[j]
            space = 0
            low = never
            for i in range(j, k - 2, -1):
                load += time[i]
                space += memory[i]
                if space > limit:
                    break
                beat = max(best[i - 1], load + belt[i - 1])
                if beat < low:
                    low = beat
            new[j] = low
        best = new
        beats.append(best[-1])
    beats = np.array(beats, dtype=np.float64)
    if not np.isfinite(beats).any():
        return np.zeros(len(orders), dtype=np.int64), np.full(len(orders), -1)
    finish = (orders[:, None] + np.arange(len(beats))) * beats
    at = finish.argmin(axis=1)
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
