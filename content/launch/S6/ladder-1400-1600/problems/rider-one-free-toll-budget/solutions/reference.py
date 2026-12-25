import sys


def smallest_budget(n, k, parent, toll):
    # parent[i], toll[i] are for spots 2..n. Return the smallest budget.
    total = [0] * (n + 1)
    biggest = [0] * (n + 1)
    cost = [0] * (n + 1)
    for i in range(2, n + 1):
        p = parent[i]
        total[i] = total[p] + toll[i]
        biggest[i] = max(biggest[p], toll[i])
        cost[i] = total[i] - biggest[i]  # viz: trip
    return sorted(cost[1:])[k - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parent = [0, 0] + data[2::2]
    toll = [0, 0] + data[3::2]
    print(smallest_budget(n, k, parent, toll))


main()
