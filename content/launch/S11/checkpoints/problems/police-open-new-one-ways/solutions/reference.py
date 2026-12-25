import sys


def new_streets(n, streets):
    # streets is a list of (u, v). Return the fewest new streets.
    root = list(range(n + 1))

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    balance = [0] * (n + 1)
    for u, v in streets:
        balance[u] += 1
        balance[v] -= 1
        root[find(u)] = find(v)
    surplus = {find(u): 0 for u, _ in streets}
    for x in range(1, n + 1):
        if balance[x] > 0:
            surplus[find(x)] += balance[x]
    total = 0
    for group in surplus:
        total += max(1, surplus[group])  # viz: group
    return total - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(new_streets(n, [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]))


main()
