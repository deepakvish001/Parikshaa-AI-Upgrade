import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    total = 0
    for mask in range(1 << n):
        loud, r = 0, 0
        for i in range(n):
            if mask >> i & 1 and a[i] > loud:
                loud = a[i]
                r += 1
        total += r * r
    print(total % 1000000007)


main()
