import sys


def main():
    sys.setrecursionlimit(10**6)
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    first = [(data[i], data[i + 1]) for i in range(1, n + 1, 2)]
    met = [[False] * (n + 1) for _ in range(n + 1)]
    colour = [[0] * (n + 1) for _ in range(n)]
    for w, b in first:
        met[w][b] = met[b][w] = True
        colour[0][w], colour[0][b] = 1, 2
    plan = [list(first)] + [[] for _ in range(n - 2)]

    def go(r, left):
        if r == n - 1:
            return True
        now, before = colour[r], colour[r - 1]
        a = 1
        while a <= n and now[a]:
            a += 1
        if a > n:
            return go(r + 1, left)
        for b in range(a + 1, n + 1):
            if now[b] or met[a][b]:
                continue
            met[a][b] = met[b][a] = True
            for ca in (1, 2):
                cost = (before[a] == ca) + (before[b] == 3 - ca)
                if cost <= left:
                    now[a], now[b] = ca, 3 - ca
                    plan[r].append((a, b) if ca == 1 else (b, a))
                    if go(r, left - cost):
                        return True
                    plan[r].pop()
                    now[a] = now[b] = 0
            met[a][b] = met[b][a] = False
        return False

    limit = 0
    while not go(1, limit):
        limit += 1
    print(limit)
    for row in plan:
        print(*[x for game in row for x in game])


main()
