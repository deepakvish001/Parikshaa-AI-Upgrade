import sys


def best_branch(crates, parent, length):
    n = len(crates) - 1
    sub = crates[:]
    far = [0] * (n + 1)
    cost = 0
    for v in range(2, n + 1):
        far[v] = far[parent[v]] + length[v]
        cost += crates[v] * far[v]
    for v in range(n, 1, -1):
        sub[parent[v]] += sub[v]
    heavy = [0] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        if not heavy[p] or sub[v] > sub[heavy[p]]:
            heavy[p] = v
    at = 1
    while heavy[at] and 2 * sub[heavy[at]] >= sub[1]:
        at = heavy[at]
        cost += length[at] * (sub[1] - 2 * sub[at])
    return at, cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crates = [0] + data[1:n + 1]
    parent = [0, 0] + data[n + 1::2]
    length = [0, 0] + data[n + 2::2]
    print(*best_branch(crates, parent, length))


main()
