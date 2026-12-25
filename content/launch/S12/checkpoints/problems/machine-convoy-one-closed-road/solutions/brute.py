import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    huge = 10**18

    def shortest(start, closed):
        far = [huge] * (n + 1)
        far[start] = 0
        for _ in range(n):
            for i, (u, v, w) in enumerate(roads):
                if i != closed:
                    far[v] = min(far[v], far[u] + w)
                    far[u] = min(far[u], far[v] + w)
        return far[n]

    near = {}
    best = huge

    def walk(town, seen, length, worst):
        nonlocal best
        for i, (u, v, w) in enumerate(roads):
            if (u == town or v == town) and u not in seen and v not in seen:
                pass
        for i, (u, v, w) in enumerate(roads):
            if town != n and town in (u, v):
                other = v if u == town else u
                if other not in seen:
                    if (town, i) not in near:
                        near[(town, i)] = shortest(town, i)
                    worst = max(worst, length + near[(town, i)])
        if town == n:
            best = min(best, max(worst, length))
            return
        for u, v, w in roads:
            if town in (u, v):
                other = v if u == town else u
                if other not in seen:
                    walk(other, seen | {town}, length + w, worst)

    walk(1, set(), 0, 0)
    print(best if best < huge else -1)


main()
