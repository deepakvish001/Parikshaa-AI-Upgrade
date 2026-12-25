import sys


def guard_cost(n, parent, cost, need):
    # parent[i] for i = 2..n; cost[i], need[i] for i = 1..n.
    far = 10**15
    here = cost[:]
    below = [far] * (n + 1)
    none = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        relies = far if need[v] else none[v]
        here[p] += min(here[v], below[v], none[v])
        below[p] = min(below[p] + min(here[v], below[v], relies), none[p] + here[v])  # viz: merge
        none[p] = min(far, none[p] + min(below[v], relies))
    if need[1]:
        return min(here[1], below[1])
    return min(here[1], below[1], none[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [0] + data[1:1 + n]
    need = [0] + data[1 + n:1 + 2 * n]
    parent = [0, 0] + data[1 + 2 * n:]
    print(guard_cost(n, parent, cost, need))


main()
