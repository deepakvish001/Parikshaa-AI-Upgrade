import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    a = d[2:2 + n]
    p = 2 + n
    for _ in range(q):
        if d[p] == 1:
            a[d[p + 1] - 1] = d[p + 2]
            p += 3
            continue
        l, r, x, k = d[p + 1:p + 5]
        p += 5
        count, total = 0, 0
        for j in range(l - 1, r):
            if count < k and a[j] > x:
                count += 1
                total += a[j]
                a[j] = 0
        print(count, total)


main()
