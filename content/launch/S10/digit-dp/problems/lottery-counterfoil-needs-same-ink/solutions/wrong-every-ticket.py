import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, w = data[0], data[1], data[2:12]
    total = 0
    for x in range(1, n + 1):
        first = sum(w[int(c)] for c in str(x))
        second = sum(w[int(c)] for c in str(k * x))
        if first == second:
            total += 1
    print(total)


main()
