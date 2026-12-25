import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[0], data[1], data[2]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    best = -1
    for mask in range(1 << n):
        if bin(mask).count("1") > k:
            continue
        bill = sum(pairs[i][mask >> i & 1] for i in range(n))
        if bill >= t and (best < 0 or bill < best):
            best = bill
    print(best)


main()
