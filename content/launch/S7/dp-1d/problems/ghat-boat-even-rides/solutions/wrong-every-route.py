import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    fee = [0] + [int(x) for x in data[2:]]
    big = 10**12

    def go(at, rides):
        if at == n:
            return 0 if rides % 2 == 0 else big
        best = big
        for nxt in range(at + 1, min(at + k, n) + 1):
            best = min(best, fee[nxt] + go(nxt, rides + 1))
        return best

    result = go(0, 0)
    print(-1 if result >= big else result)


main()
