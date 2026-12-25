import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = [0] + data[2:2 + n]
    p = [0, 0] + data[2 + n:1 + 2 * n]
    at = 1 + 2 * n
    for _ in range(q):
        u, v, a, b = data[at:at + 4]
        at += 4
        up = [u]
        while up[-1] != 1:
            up.append(p[up[-1]])
        other = []
        x = v
        while x not in up:
            other.append(x)
            x = p[x]
        line = [w[y] for y in up[:up.index(x) + 1] + other]
        print(min(sum(a * (t - y) if y < t else b * (y - t) for y in line) for t in line))


main()
