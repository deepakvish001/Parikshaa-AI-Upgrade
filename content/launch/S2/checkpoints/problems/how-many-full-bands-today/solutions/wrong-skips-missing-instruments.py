import sys


def full_bands(m, p):
    count = [0] * (m + 1)
    for x in p:
        count[x] += 1  # viz: add
    return min(c for c in count[1:] if c > 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(full_bands(m, data[2:2 + n]))


main()
