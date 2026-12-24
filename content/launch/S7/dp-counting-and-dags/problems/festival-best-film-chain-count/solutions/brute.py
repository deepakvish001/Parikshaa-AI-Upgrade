import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    s = data[2:2 + n]
    out = [[] for _ in range(n)]
    for i in range(m):
        out[data[2 + n + 2 * i] - 1].append(data[3 + n + 2 * i] - 1)
    stack = [(u, s[u]) for u in range(n)]
    best, count = None, 0
    while stack:
        u, value = stack.pop()
        if best is None or value > best:
            best, count = value, 1
        elif value == best:
            count += 1
        for v in out[u]:
            stack.append((v, value + s[v]))
    print(best, count % 1000000007)


main()
