import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    stones = data[1:]
    there = set(stones)
    at, k = 0, 0
    while at != stones[-1]:
        for d in (k + 1, k, k - 1):
            if d > 0 and at + d in there:
                at, k = at + d, d
                break
        else:
            break
    print("YES" if at == stones[-1] else "NO")


main()
