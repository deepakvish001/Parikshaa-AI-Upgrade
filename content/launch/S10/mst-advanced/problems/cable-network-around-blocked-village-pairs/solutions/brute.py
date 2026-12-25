import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + n]
    blocked = set()
    for at in range(2 + n, len(data), 2):
        blocked.add((data[at] - 1, data[at + 1] - 1))
        blocked.add((data[at + 1] - 1, data[at] - 1))
    pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            if (i, j) not in blocked:
                pairs.append((a[i] + a[j], i, j))
    pairs.sort()
    group = list(range(n))
    total = used = 0
    for cost, i, j in pairs:
        if group[i] != group[j]:
            total += cost
            used += 1
            old, new = group[i], group[j]
            group = [new if g == old else g for g in group]
    print(total if used == n - 1 else -1)


main()
