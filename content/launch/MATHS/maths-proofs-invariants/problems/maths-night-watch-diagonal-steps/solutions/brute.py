import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    here = {(0, 0)}
    now = 0
    for i in range(n):
        t, x, y = data[1 + 3 * i: 4 + 3 * i]
        while now < t:
            here = {(a + dx, b + dy) for a, b in here for dx in (-1, 1) for dy in (-1, 1)}
            now += 1
        if (x, y) not in here:
            print(i + 1)
            return
        here = {(x, y)}
    print(0)


main()
