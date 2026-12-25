import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [[] for _ in range(n + 1)]
    for i in range(m):
        x, y = data[2 + 2 * i], data[3 + 2 * i]
        roads[x].append((y, 1 << i))
        roads[y].append((x, 1 << i))
    good = 0
    for u in range(1, n + 1):
        seen = {(u, 0)}
        todo = [(u, 0)]
        ways = [set() for _ in range(n + 1)]
        while todo:
            v, used = todo.pop()
            ways[v].add(bin(used).count("1") % 2)
            for w, bit in roads[v]:
                if not used & bit and (w, used | bit) not in seen:
                    seen.add((w, used | bit))
                    todo.append((w, used | bit))
        good += sum(len(ways[v]) == 2 for v in range(u + 1, n + 1))
    print(good)


main()
