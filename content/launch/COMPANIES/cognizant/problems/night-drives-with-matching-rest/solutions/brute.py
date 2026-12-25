import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    best = 0
    for mask in range(1 << n):
        total = 0
        i = 0
        free_from = 0
        good = True
        while i < n and good:
            if not mask >> i & 1:
                i += 1
                continue
            j = i
            while j < n and mask >> j & 1:
                total += a[j]
                j += 1
            length = j - i
            if length > 2 or i < free_from:
                good = False
            free_from = j + length
            i = j
        if good:
            best = max(best, total)
    print(best)


main()
