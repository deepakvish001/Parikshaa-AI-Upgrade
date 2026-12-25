import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    a, b = 0, 0
    side = ["R"] * n
    for i in range(n - 1, -1, -1):
        if a <= b:
            a += s + i
            side[i] = "L"
        else:
            b += s + i
    print(abs(a - b))
    print("".join(side))


main()
