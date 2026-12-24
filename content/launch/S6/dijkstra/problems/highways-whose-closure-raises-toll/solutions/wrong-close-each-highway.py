import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]

    def cost(closed):
        best = [10**18] * (n + 1)
        best[1] = 0
        changed = True
        while changed:
            changed = False
            for i, (a, b, w) in enumerate(roads):
                if i == closed:
                    continue
                for u, v in ((a, b), (b, a)):
                    if best[u] + w < best[v]:
                        best[v] = best[u] + w
                        changed = True
        return best[n]

    normal = cost(-1)
    found = [i + 1 for i in range(m) if cost(i) > normal]
    print(len(found))
    if found:
        print(*found)


main()
