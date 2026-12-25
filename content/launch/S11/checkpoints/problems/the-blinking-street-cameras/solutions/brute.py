import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T, k = data[:3]
    a = data[3:]
    total, first = 0, 0
    for t in range(1, T + 1):
        if sum(1 for x in a if t % x == 0) == k:
            total += 1
            if first == 0:
                first = t
    print(total, first)


main()
