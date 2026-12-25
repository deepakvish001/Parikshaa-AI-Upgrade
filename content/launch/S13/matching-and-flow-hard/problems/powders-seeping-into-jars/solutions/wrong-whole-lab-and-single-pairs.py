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
    k = 1
    width, fine = sum(t), sum(s)
    for j in range(m):
        k = max(k, -(-b[j] // (s[j] * width)))
    for i in range(n):
        k = max(k, -(-(a[i] - spare) // (t[i] * fine)))
    print(k)


main()
