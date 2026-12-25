import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:n + 1]]
    par = [int(x) - 1 for x in data[n + 1:]]
    best = 0
    for mask in range(1 << n):
        deg = [0] * n
        for i in range(1, n):
            p = par[i - 1]
            if mask >> i & 1 and mask >> p & 1:
                deg[i] += 1
                deg[p] += 1
        if max(deg) <= 1:
            best = max(best, sum(w[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
