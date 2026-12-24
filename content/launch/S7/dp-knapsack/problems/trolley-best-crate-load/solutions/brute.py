import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    items = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    states = {(0, 0)}
    for w, p in items:
        states |= {(a + w, b + p) for a, b in states if a + w <= W}
    print(max(b for a, b in states))


main()
