import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))
    total = 0
    stack = [(1, 0)]
    while stack:
        u, length = stack.pop()
        if u == n:
            total += length * length
        for v, w in out[u]:
            stack.append((v, length + w))
    print(total % 1000000007)


main()
