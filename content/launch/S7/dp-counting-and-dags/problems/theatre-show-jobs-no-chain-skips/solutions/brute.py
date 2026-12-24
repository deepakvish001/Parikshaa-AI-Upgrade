import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    out = [[] for _ in range(n)]
    for i in range(m):
        out[data[2 + n + 2 * i] - 1].append(data[3 + n + 2 * i] - 1)
    stack = [([u], d[u]) for u in range(n)]
    best, common = 0, set()
    while stack:
        chain, length = stack.pop()
        if length > best:
            best, common = length, set(chain)
        elif length == best:
            common &= set(chain)
        for v in out[chain[-1]]:
            stack.append((chain + [v], length + d[v]))
    print(len(common))
    print(*sorted(u + 1 for u in common))


main()
