import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = data[2:2 + n]
    for k in range(q):
        l, r, x = data[2 + n + 3 * k:5 + n + 3 * k]
        total = run = 0
        for value in v[l - 1:r]:
            run = run + 1 if value <= x else 0
            total += run
        print(total)


main()
