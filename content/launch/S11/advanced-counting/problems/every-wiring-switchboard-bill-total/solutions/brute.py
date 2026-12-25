import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    price = [0] + data[1:]
    pairs = list(itertools.combinations(range(n), 2))
    total = 0
    for chosen in itertools.combinations(pairs, n - 1):
        group = list(range(n))
        deg = [0] * n
        joined = 0
        for a, b in chosen:
            deg[a] += 1
            deg[b] += 1
            x, y = group[a], group[b]
            if x != y:
                joined += 1
                group = [x if g == y else g for g in group]
        if joined == n - 1:
            total += sum(price[d] for d in deg)
    print(total % 1000000007)


import itertools
main()
