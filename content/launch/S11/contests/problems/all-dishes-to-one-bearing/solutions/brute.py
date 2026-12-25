import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M, p, q = data[:4]
    a = data[4:]
    best = None
    for x in range(M):
        total = 0
        for v in a:
            total += min(p * ((x - v) % M), q * ((v - x) % M))
        if best is None or total < best:
            best = total
    print(best)


main()
