import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    fee = [0] + [int(x) for x in data[3:]]
    big = 10**12

    def go(at, used):
        if at == n:
            return 0
        best = big
        for nxt in range(at + 1, min(at + m, n) + 1):
            if fee[nxt] < 0:
                continue
            if nxt - at <= k:
                best = min(best, fee[nxt] + go(nxt, used))
            if not used:
                best = min(best, fee[nxt] + go(nxt, True))
        return best

    result = go(0, False)
    print(-1 if result >= big else result)


main()
