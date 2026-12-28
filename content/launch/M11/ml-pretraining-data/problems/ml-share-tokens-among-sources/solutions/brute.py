import sys
import math


def share_budget(T, B, E, tau):
    if B > E * sum(T):
        return None
    logs = [math.log(x) / tau for x in T]
    top = max(logs)
    w = [math.exp(v - top) for v in logs]
    s = sum(w)
    q = [v / s for v in w]
    c = [E * x for x in T]
    full = [False] * len(T)
    while True:
        rest = B - sum(c[i] for i in range(len(T)) if full[i])
        level = rest / sum(q[i] for i in range(len(T)) if not full[i])
        over = [i for i in range(len(T)) if not full[i] and level * q[i] > c[i]]
        if not over:
            break
        for i in over:
            full[i] = True
        if all(full):
            return c
    return [c[i] if full[i] else level * q[i] for i in range(len(T))]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, B, E, tau = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        T = [int(x) for x in data[at + 4:at + 4 + m]]
        at += 4 + m
        x = share_budget(T, B, E, tau)
        print("-1" if x is None else " ".join("%.9f" % v for v in x))


main()
