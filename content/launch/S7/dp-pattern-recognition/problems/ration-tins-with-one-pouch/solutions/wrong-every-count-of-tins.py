import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    best = [0] * (cap + 1)
    for i in range(n):
        w, p, c, q = data[2 + 4 * i:6 + 4 * i]
        new = best[:]
        for x in range(cap + 1):
            k = 1
            while k <= c and q + k * w <= x:
                if best[x - q - k * w] + k * p > new[x]:
                    new[x] = best[x - q - k * w] + k * p
                k += 1
        best = new
    print(best[cap])


main()
