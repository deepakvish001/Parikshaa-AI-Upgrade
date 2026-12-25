import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    side = ["LRRL"[(n - 1 - i) % 4] for i in range(n)]
    diff = sum(s + i if c == "L" else -(s + i) for i, c in enumerate(side))
    print(abs(diff))
    print("".join(side))


main()
