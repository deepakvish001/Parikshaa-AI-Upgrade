import sys


def main():
    data = sys.stdin.read().split()
    n, m, kind = int(data[0]), int(data[1]), data[2]
    roads = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    near = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(roads):
        near[a].append((b, i))
        near[b].append((a, i))
    K, S = kind.count("K"), kind.count("S")
    best, road = 0, 0
    for closed in range(m):
        start = roads[closed][0]
        seen = {start}
        todo = [start]
        while todo:
            x = todo.pop()
            for y, i in near[x]:
                if i != closed and y not in seen:
                    seen.add(y)
                    todo.append(y)
        k = sum(1 for x in seen if kind[x - 1] == "K")
        s = sum(1 for x in seen if kind[x - 1] == "S")
        pairs = k * (S - s) + (K - k) * s
        if pairs > best:
            best, road = pairs, closed + 1
    print(road, best)


main()
