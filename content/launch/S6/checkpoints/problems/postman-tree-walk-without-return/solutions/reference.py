import sys


def shortest_walk(n, up, letters):
    # up[i] for i = 2..n; letters is a list of house numbers.
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[up[i]] + 1
    needed = [False] * (n + 1)
    for h in letters:
        needed[h] = True
    lanes = 0
    for v in range(n, 1, -1):
        if needed[v]:  # viz: up
            needed[up[v]] = True
            lanes += 1
    return 2 * lanes - max(depth[h] for h in letters)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    up = [0, 0] + data[2:n + 1]
    print(shortest_walk(n, up, data[n + 1:]))


main()
