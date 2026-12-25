import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    temps = data[2:2 + n]
    for i in range(q):
        left, right = data[2 + n + 2 * i], data[3 + n + 2 * i]
        part = temps[left - 1:right]
        low, high = min(part), max(part)
        cold = left + part.index(low)
        hot = right - part[::-1].index(high)
        print(cold, low, hot, high)


main()
