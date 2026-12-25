import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    cuts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for i in range(q):
        L, R = data[at + 2 * i], data[at + 2 * i + 1]
        inside = [c for c in cuts if L <= c[0] and c[1] <= R]
        print(sum(1 for b in inside if any(a[0] < b[0] and b[1] < a[1] for a in inside)))


main()
