import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    p = data[1:]
    total = 0
    for mask in range(1 << (n - 1)):
        last, current, good = 0, 0, True
        for i in range(n):
            current += p[i]
            if i == n - 1 or mask >> i & 1:
                if current < last:
                    good = False
                    break
                last, current = current, 0
        total += good
    print(total % 1000000007)


main()
