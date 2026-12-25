import random
import sys


def main():
    rng = random.Random(1)
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    good = 0
    for l in range(m):
        up = list(range(n + 1))
        side = [0] * (n + 1)
        parts = n
        for r in range(l, m):
            u, v = edges[r]
            p = 0
            while up[u] != u:
                p ^= side[u]
                u = up[u]
            while up[v] != v:
                p ^= side[v]
                v = up[v]
            if u == v:
                if not p:
                    break
            else:
                if rng.random() < 0.5:
                    u, v = v, u
                up[v] = u
                side[v] = p ^ 1
                parts -= 1
            if parts == 1:
                good += 1
    print(good)


main()
