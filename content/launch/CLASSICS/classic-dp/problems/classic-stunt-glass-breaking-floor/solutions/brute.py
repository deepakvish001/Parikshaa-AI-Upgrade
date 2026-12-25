import sys


def main():
    k, n = map(int, sys.stdin.read().split())
    prev = list(range(n + 1))
    for _ in range(k - 1):
        cur = [0] * (n + 1)
        for floors in range(1, n + 1):
            cur[floors] = 1 + min(max(prev[x - 1], cur[floors - x]) for x in range(1, floors + 1))
        prev = cur
    print(prev[n])


main()
