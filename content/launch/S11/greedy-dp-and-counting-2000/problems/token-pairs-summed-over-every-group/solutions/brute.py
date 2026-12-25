import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, gap = data[0], data[1]
    x = sorted(data[2:])
    total = 0
    for mask in range(1 << n):
        waiting = None
        for i in range(n):
            if mask >> i & 1:
                if waiting is not None and x[i] - waiting <= gap:
                    total += 1
                    waiting = None
                else:
                    waiting = x[i]
    print(total % 1000000007)


main()
