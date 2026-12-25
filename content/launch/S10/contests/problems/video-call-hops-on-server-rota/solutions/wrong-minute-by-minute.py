import sys


def main():
    data = sys.stdin.read().split()
    m, size, q = int(data[0]), int(data[1]), int(data[2])
    rows = data[3:3 + m * size]
    rest = data[3 + m * size:]
    for i in range(q):
        n, t = int(rest[2 * i]), int(rest[2 * i + 1])
        ways = [1] + [0] * (m - 1)
        for minute in range(n):
            start = (minute % size) * m
            new = [0] * m
            for a in range(m):
                for b in range(m):
                    if rows[start + a][b] == "1":
                        new[b] = (new[b] + ways[a]) % 1000000007
            ways = new
        print(ways[t - 1])


main()
