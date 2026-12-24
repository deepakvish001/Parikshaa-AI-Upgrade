import sys


def best_branch(crates, parent, length):
    # Lists are 1-indexed; parent[i] and length[i] are set for i >= 2. Return (branch, cost).
    n = len(crates) - 1
    far = [0] * (n + 1)
    cost = [0] * (n + 1)
    for v in range(2, n + 1):
        far[v] = far[parent[v]] + length[v]
        cost[1] += crates[v] * far[v]
    sub = crates[:]
    for v in range(n, 1, -1):
        sub[parent[v]] += sub[v]
    best = 1
    for v in range(2, n + 1):
        cost[v] = cost[parent[v]] + length[v] * (sub[1] - 2 * sub[v])
        if cost[v] < cost[best]:  # viz: move
            best = v
    return best, cost[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crates = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1::2]
    length = [0, 0] + data[n + 2::2]
    print(*best_branch(crates, parent, length))


main()
