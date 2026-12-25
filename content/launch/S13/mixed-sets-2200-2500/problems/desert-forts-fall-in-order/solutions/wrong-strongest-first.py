import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, engines = data[0], data[1]
    s = [0] + data[2:2 + n]
    near = [[] for _ in range(n + 1)]
    for i, p in enumerate(data[2 + n:], 2):
        near[i].append(p)
        near[p].append(i)
    standing = [True] * (n + 1)
    losses = []
    for v in sorted(range(1, n + 1), key=lambda i: -s[i]):
        standing[v] = False
        losses.append(s[v] + max([s[u] for u in near[v] if standing[u]], default=0))
    losses.sort(reverse=True)
    print(sum(losses[engines:]))


main()
