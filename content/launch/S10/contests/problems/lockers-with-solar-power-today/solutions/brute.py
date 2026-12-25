import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    cables = sorted((data[5 + 3 * j], data[3 + 3 * j], data[4 + 3 * j]) for j in range(m))
    at = 3 + 3 * m
    for _ in range(q):
        k = data[at]
        solar = data[at + 1:at + 1 + k]
        at += 1 + k
        group = list(range(n + 1))
        for x in solar:
            group[x] = 0
        cost = 0
        for c, a, b in cables:
            x, y = group[a], group[b]
            if x != y:
                cost += c
                group = [x if g == y else g for g in group]
        print(cost)


main()
