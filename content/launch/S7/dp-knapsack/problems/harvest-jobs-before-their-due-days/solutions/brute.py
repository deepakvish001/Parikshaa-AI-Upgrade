import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    fields = list(zip(data[1::3], data[2::3], data[3::3]))
    best = 0

    def go(used, left, earned):
        nonlocal best
        best = max(best, earned)
        for i, (d, u, p) in enumerate(left):
            if used + d <= u:
                go(used + d, left[:i] + left[i + 1:], earned + p)

    go(0, fields, 0)
    print(best)


main()
