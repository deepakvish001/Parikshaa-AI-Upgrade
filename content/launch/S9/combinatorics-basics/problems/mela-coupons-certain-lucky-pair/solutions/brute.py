import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    partners = []
    for i in range(n):
        mask = 0
        for j in range(i):
            if (i + j + 2) % m == 0:
                mask |= 1 << j
        partners.append(mask)
    dull = [False] * (1 << n)
    dull[0] = True
    size = [0] * (1 << n)
    for i in range(n):
        for s in range(1 << i):
            t = s | (1 << i)
            size[t] = size[s] + 1
            dull[t] = dull[s] and not (s & partners[i])
    best = max(size[s] for s in range(1 << n) if dull[s])
    ways = sum(1 for s in range(1 << n) if dull[s] and size[s] == best)
    print(-1 if best == n else best + 1, ways % 1000000007)


main()
