import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]

    def fine(edges):
        colour = [0] * (n + 1)
        for s in range(1, n + 1):
            if colour[s]:
                continue
            colour[s] = 1
            again = True
            while again:
                again = False
                for u, v in edges:
                    for a, b in ((u, v), (v, u)):
                        if colour[a] and not colour[b]:
                            colour[b] = 3 - colour[a]
                            again = True
        return all(colour[u] != colour[v] for u, v in edges)

    if not fine(roads):
        print(-1)
        return
    have = {(min(u, v), max(u, v)) for u, v in roads}
    total = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if (a, b) not in have and not fine(roads + [(a, b)]):
                total += 1
    print(total)


main()
