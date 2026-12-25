import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    cut = 2 + 2 * n
    a, t, b, s = data[2:cut:2], data[3:cut:2], data[cut::2], data[cut + 1::2]
    spare = sum(a) - sum(b)
    if spare < 0:
        print(-1)
        return
    fine = sum(s)
    k, held, width = 1, 0, 0
    for i in sorted(range(n), key=lambda i: -a[i] / t[i]):
        held += a[i]
        width += t[i]
        k = max(k, -(-(held - spare) // (width * fine)))
    for j in range(m):
        k = max(k, -(-b[j] // (s[j] * width)))
    print(k)


main()
