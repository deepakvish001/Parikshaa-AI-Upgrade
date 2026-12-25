import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    up = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1
    for _ in range(q):
        u, v = int(data[at]), int(data[at + 1])
        at += 2
        while v != 0 and v != u:
            v = up[v]
        print("YES" if v == u else "NO")


main()
