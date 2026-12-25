import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    diff = [0] * (n + 1)
    way = []
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        forward = diff[u] <= diff[v]
        way.append(">" if forward else "<")
        a, b = (u, v) if forward else (v, u)
        diff[a] += 1
        diff[b] -= 1
    print("".join(way))


main()
