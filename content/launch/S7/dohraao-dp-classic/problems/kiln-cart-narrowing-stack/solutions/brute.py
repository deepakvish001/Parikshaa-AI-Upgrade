import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    pots = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    best = 0
    for mask in range(1, 1 << n):
        picked = [pots[i] for i in range(n) if mask >> i & 1]
        if sum(q[1] for q in picked) > W:
            continue
        if all(picked[i + 1][0] <= picked[i][0] for i in range(len(picked) - 1)):
            best = max(best, sum(q[2] for q in picked))
    print(best)


main()
