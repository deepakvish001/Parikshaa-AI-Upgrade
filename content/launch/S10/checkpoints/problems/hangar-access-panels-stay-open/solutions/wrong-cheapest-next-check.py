import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, m = next(data), next(data)
    d = [next(data) for _ in range(n)]
    panels = {}
    for _ in range(m):
        w, k = next(data), next(data)
        mask = 0
        for _ in range(k):
            mask |= 1 << (next(data) - 1)
        panels[mask] = panels.get(mask, 0) + w
    full = (1 << n) - 1
    done = 0
    total = 0
    while done != full:
        choice = None
        for j in range(n):
            if not done >> j & 1:
                after = done | 1 << j
                cost = d[j] * sum(w for p, w in panels.items() if p & after and p & (full ^ done))
                if choice is None or cost < choice[0]:
                    choice = (cost, j)
        total += choice[0]
        done |= 1 << choice[1]
    print(total)


main()
