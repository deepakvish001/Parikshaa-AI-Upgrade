import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, m, target = data[:3]
    paths = [data[3 + 3 * i: 6 + 3 * i] for i in range(m)]
    best = [None] * k
    best[0] = 0
    for steps in range(1, k * (target + 2) + 1):
        new = [None] * k
        for u, v, w in paths:
            if best[u - 1] is not None and (new[v - 1] is None or best[u - 1] + w > new[v - 1]):
                new[v - 1] = best[u - 1] + w
        best = new
        if max(x for x in best if x is not None) >= target:
            print(steps)
            return
    print(-1)


main()
