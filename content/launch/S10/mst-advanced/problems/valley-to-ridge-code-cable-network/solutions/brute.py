import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    x = data[2:2 + p]
    y = data[2 + p:2 + p + q]
    pairs = []
    for i in range(p):
        for j in range(q):
            pairs.append((x[i] ^ y[j], i, p + j))
    pairs.sort()
    group = list(range(p + q))
    total = 0
    for cost, i, j in pairs:
        if group[i] != group[j]:
            total += cost
            old, new = group[i], group[j]
            group = [new if g == old else g for g in group]
    print(total)


main()
