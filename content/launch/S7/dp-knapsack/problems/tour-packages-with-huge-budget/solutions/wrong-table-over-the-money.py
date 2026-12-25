import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    best = [0] * (B + 1)
    for p, s in zip(data[2::2], data[3::2]):
        for m in range(B, p - 1, -1):
            best[m] = max(best[m], best[m - p] + s)
    print(best[B])


main()
