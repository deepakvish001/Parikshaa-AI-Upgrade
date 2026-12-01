import sys


# Bug: correct, but checks every pair: about n * n / 2 products, 3 * 10^9 when n = 8 * 10^4.
def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    best = a[0] * a[1]
    for i in range(n):
        ai = a[i]
        for j in range(i + 1, n):
            p = ai * a[j]
            if p > best:
                best = p
    print(best)


main()
