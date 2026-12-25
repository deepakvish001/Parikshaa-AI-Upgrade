import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    b = data[1 + n:1 + 2 * n]
    pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            pairs.append((max(a[i] + b[j], a[j] + b[i]), i, j))
    pairs.sort()
    group = list(range(n))
    total = 0
    for cost, i, j in pairs:
        if group[i] != group[j]:
            total += cost
            old, new = group[i], group[j]
            group = [new if g == old else g for g in group]
    print(total)


main()
