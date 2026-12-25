import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    bal = d[2:2 + n]
    at = 2 + n
    for _ in range(q):
        a, b, x, y = d[at:at + 4]
        at += 4
        if a != b:
            bal[a - 1] += y - x
            bal[b - 1] += x - y
        print(bal[a - 1], bal[b - 1])
    print(sum(bal))


main()
