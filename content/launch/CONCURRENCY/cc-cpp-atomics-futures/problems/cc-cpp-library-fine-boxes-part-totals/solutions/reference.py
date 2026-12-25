import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    slips = data[2:2 + n]
    size, more = divmod(n, k)
    sums = []
    start = 0
    for part in range(k):
        length = size + (1 if part < more else 0)
        sums.append(sum(slips[start:start + length]))
        start += length
    print(*sums)
    print("total", sum(sums))
    print("helpers", k, "together", k)


main()
