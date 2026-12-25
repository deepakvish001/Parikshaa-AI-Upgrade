import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    maker = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r, a, b = data[at:at + 4]
        at += 4
        want, other = a, b
        checked = 0
        for i in range(l - 1, r):
            if maker[i] == want:
                checked += 1
                want, other = other, want
        print(checked)


main()
