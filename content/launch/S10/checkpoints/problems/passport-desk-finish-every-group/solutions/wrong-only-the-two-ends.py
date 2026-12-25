import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1::2]]
    b = [int(x) for x in data[2::2]]
    n = len(a)
    total = 0
    if n <= 3000:
        for l in range(n):
            work = 0
            for r in range(l, n):
                work += b[r]
                total += max(a[l] + work, a[r] + b[r])
    else:
        work = 0
        for r in range(n):
            work += b[r]
            total += max(a[0] + work, a[r] + b[r]) * (r + 1)
    print(total % 1000000007)


main()
