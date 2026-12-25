import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    h = data[2:2 + n]
    out = []
    for j in range(q):
        l, r = data[2 + n + 2 * j:4 + n + 2 * j]
        part = h[l - 1:r]
        top = max(part)
        out.append(max(min(part), top - (sum(part) - top)))
    print("\n".join(map(str, out)))


main()
