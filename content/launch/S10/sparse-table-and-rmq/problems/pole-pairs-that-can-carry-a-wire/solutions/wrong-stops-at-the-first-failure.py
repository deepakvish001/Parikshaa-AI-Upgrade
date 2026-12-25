import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[1:1 + n]
    total = 0
    for l in range(n):
        base = h[l]
        top = base
        for r in range(l + 1, n):
            y = h[r]
            if y > top:
                top = y
            if base + y >= top:
                total += 1
            else:
                break
    print(total)


main()
