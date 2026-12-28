import sys
import math


def read_run(T, V, good, wait):
    E = len(T)
    for e in range(E):
        if not math.isfinite(T[e]) or not math.isfinite(V[e]):
            return "blown", e + 1
        if e > 0 and T[e] > 2 * min(T[:e]):
            return "blown", e + 1
    start = E
    while start > 0 and V[start - 1] < 0.8 * T[start - 1]:
        start -= 1
    if E - start >= wait:
        return "leak", start + 1
    b = V.index(min(V))
    if E - (b + 1) >= wait and V[-1] > 1.1 * V[b] and T[-1] < T[b]:
        return "overfit", b + 2
    if min(T) > good:
        for s in range(E):
            if not any(later < 0.99 * T[s] for later in T[s + 1:]):
                return ("stuck", s + 1) if E - (s + 1) >= wait else ("short", E)
    return "fine", b + 1


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        E, good, wait = rows[1 + 3 * i].split()
        T = [float(v) for v in rows[2 + 3 * i].split()]
        V = [float(v) for v in rows[3 + 3 * i].split()]
        print(*read_run(T, V, float(good), int(wait)))


main()
