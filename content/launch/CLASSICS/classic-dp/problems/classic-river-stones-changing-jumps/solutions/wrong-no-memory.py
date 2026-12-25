import sys


def main():
    sys.setrecursionlimit(10000)
    data = [int(x) for x in sys.stdin.read().split()]
    stones = data[1:]
    there = set(stones)

    def go(at, k):
        if at == stones[-1]:
            return True
        for d in (k + 1, k, k - 1):
            if d > 0 and at + d in there and go(at + d, d):
                return True
        return False

    print("YES" if go(0, 0) else "NO")


main()
