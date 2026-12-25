import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    seen = []
    for i in range(q):
        u, v, c = data[2 + 3 * i:5 + 3 * i]
        seen.append((c, u, v))
        group = list(range(n + 1))
        total = joins = 0
        for cost, a, b in sorted(seen):
            x, y = a, b
            while group[x] != x:
                group[x] = group[group[x]]
                x = group[x]
            while group[y] != y:
                group[y] = group[group[y]]
                y = group[y]
            if x != y:
                group[x] = y
                total += cost
                joins += 1
        print(total if joins == n - 1 else -1)


main()
