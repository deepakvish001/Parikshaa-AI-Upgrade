import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cost = [int(x) for x in data[1:]]
    best = sum(cost)
    for mask in range(1 << n):
        ok = True
        for i in range(n - 1):
            if not mask >> i & 1 and not mask >> (i + 1) & 1:
                ok = False
                break
        if ok:
            best = min(best, sum(cost[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
