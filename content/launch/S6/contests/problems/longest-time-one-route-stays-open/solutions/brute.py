import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, l, r = data[2 + 4 * i: 6 + 4 * i]
        near[u].append((v, l, r))
        near[v].append((u, l, r))
    best = 0
    seen = {1}

    def walk(at, low, high):
        nonlocal best
        if at == n:
            best = max(best, high - low + 1)
            return
        for to, l, r in near[at]:
            if to not in seen and max(low, l) <= min(high, r):
                seen.add(to)
                walk(to, max(low, l), min(high, r))
                seen.remove(to)

    walk(1, 1, 10**9)
    print(best)


main()
