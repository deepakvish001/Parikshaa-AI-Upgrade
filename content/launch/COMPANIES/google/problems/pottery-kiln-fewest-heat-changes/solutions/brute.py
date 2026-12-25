import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    heat = [int(x) for x in data[2:2 + n]]
    need = [0] * n
    for k in range(m):
        a, b = int(data[2 + n + 2 * k]) - 1, int(data[3 + n + 2 * k]) - 1
        need[b] |= 1 << a
    inf = 10 ** 9
    best = [[inf, inf] for _ in range(1 << n)]
    best[0] = [0, 0]
    for done in range(1 << n):
        for h in range(2):
            now = best[done][h]
            if now == inf:
                continue
            for j in range(n):
                if done >> j & 1 or need[j] & done != need[j]:
                    continue
                want = heat[j] - 1
                cost = now + (want != h)
                nxt = done | 1 << j
                if cost < best[nxt][want]:
                    best[nxt][want] = cost
    answer = min(best[-1])
    print(answer if answer < inf else -1)


main()
