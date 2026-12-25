import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    order = sorted(range(m), key=lambda i: roads[i][2])

    def cheapest(special):
        parent = list(range(n + 1))

        def root(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        total, joined = 0, 0
        todo = [(roads[i][2] - (roads[i][3] if i == special else 0), i) for i in order]
        if special >= 0:
            todo.sort()
        for cost, i in todo:
            a, b = root(roads[i][0]), root(roads[i][1])
            if a != b:
                parent[a] = b
                total += cost
                joined += 1
        return total if joined == n - 1 else -1

    best, pick = cheapest(-1), 0
    if best >= 0:
        for j in range(m):
            value = cheapest(j)
            if value < best:
                best, pick = value, j + 1
    print(best, pick)


main()
