import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1:]
    best = 0
    for mask in range(1, 1 << n):
        picked = [h[i] for i in range(n) if mask >> i & 1]
        if sum(picked[i + 1] <= picked[i] for i in range(len(picked) - 1)) <= 1:
            best = max(best, len(picked))
    print(best)


main()
