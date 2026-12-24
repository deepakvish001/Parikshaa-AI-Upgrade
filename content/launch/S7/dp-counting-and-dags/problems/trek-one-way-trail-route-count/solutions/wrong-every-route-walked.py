import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[data[2 + 2 * i]].append(data[3 + 2 * i])
    total = 0
    stack = [1]
    while stack:
        u = stack.pop()
        if u == n:
            total += 1
        stack.extend(out[u])
    print(total % 1000000007)


main()
