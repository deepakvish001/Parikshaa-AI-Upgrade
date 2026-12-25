import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, e, k = data[:4]
    a = data[4:]
    for _ in range(k):
        before = e
        for v in a:
            e = min(c, max(0, e + v))
        if e == before:
            break
    print(e)


main()
