import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[:3]
    fits = [[] for _ in range(n)]
    for i in range(k):
        fits[d[3 + 2 * i] - 1].append(d[4 + 2 * i])
    best = [None]
    now = []

    def go(i, used):
        if i == n:
            key = (-sum(1 for c in now if c), [c or 10**9 for c in now])
            if best[0] is None or key < best[0][0]:
                best[0] = (key, list(now))
            return
        for c in fits[i] + [0]:
            if c == 0 or c not in used:
                now.append(c)
                go(i + 1, used | {c})
                now.pop()

    go(0, set())
    print(sum(1 for c in best[0][1] if c))
    print(*best[0][1])


main()
