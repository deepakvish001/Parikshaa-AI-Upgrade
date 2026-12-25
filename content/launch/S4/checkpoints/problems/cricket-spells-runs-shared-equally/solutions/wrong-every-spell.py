import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, L = data[:3]
    r = data[3:]
    good = 0
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += r[j]
            if j - i + 1 >= L and total % k == 0:
                good += 1
    print(good)


main()
