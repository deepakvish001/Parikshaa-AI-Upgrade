import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, t = int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])
        roads[u].append((v, t))
        roads[v].append((u, t))
    totals = []
    used = {1}

    def walk(at, total):
        if at == n:
            totals.append(total)
            return
        for to, t in roads[at]:
            if to not in used:
                used.add(to)
                walk(to, total + t)
                used.discard(to)

    walk(1, 0)
    print(totals.count(min(totals)) % 1000000007 if totals else 0)


main()
