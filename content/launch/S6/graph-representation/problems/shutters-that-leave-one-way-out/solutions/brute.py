import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    open_set = set()
    out = []
    for i in range(q):
        x, y = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        open_set ^= {(min(x, y), max(x, y))}
        count = [0] * (n + 1)
        for u, v in open_set:
            count[u] += 1
            count[v] += 1
        out.append(count.count(1))
    print(*out)


main()
