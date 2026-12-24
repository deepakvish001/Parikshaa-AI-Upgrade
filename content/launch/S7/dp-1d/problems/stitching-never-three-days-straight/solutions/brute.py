import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    earn = data[1:]
    best = 0
    for mask in range(1 << n):
        if mask & (mask >> 1) & (mask >> 2):
            continue
        best = max(best, sum(earn[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
