import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    total = 0
    for i in range(n):
        for j in range(i):
            for k in range(j):
                p, q, r = a[i] ^ a[j], a[j] ^ a[k], a[i] ^ a[k]
                if p < q + r and q < p + r and r < p + q:
                    total += 1
    print(total)


main()
