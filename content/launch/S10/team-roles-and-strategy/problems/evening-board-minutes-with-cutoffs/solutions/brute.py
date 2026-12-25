import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:]
    big = 10**18
    total = [0] * (1 << n)
    best = [big] * (1 << n)
    best[0] = 0
    for mask in range(1, 1 << n):
        low = (mask & -mask).bit_length() - 1
        total[mask] = total[mask & (mask - 1)] + d[low]
        for i in range(n):
            if mask >> i & 1 and total[mask] <= c[i]:
                best[mask] = min(best[mask], best[mask ^ (1 << i)] + total[mask])
    print(best[-1] if best[-1] < big else -1)


main()
