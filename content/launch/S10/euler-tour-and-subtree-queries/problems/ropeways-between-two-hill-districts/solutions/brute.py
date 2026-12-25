import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    up = [0, 0] + [int(v) for v in data[3:n + 2]]
    rest = [int(v) for v in data[n + 2:]]

    def district(v, x, y):
        while v:
            if v == x:
                return 1
            if v == y:
                return 2
            v = up[v]
        return 0

    ropes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    for j in range(q):
        x, y = rest[2 * m + 2 * j], rest[2 * m + 2 * j + 1]
        total = 0
        for a, b in ropes:
            if {district(a, x, y), district(b, x, y)} == {1, 2}:
                total += 1
        print(total)


main()
