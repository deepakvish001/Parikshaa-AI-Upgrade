import sys


# Bug: correct, but checks every pair: about n * n / 2 differences, 3 * 10^9 when n = 8 * 10^4.
def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    best = abs(a[1] - a[0])
    for i in range(n):
        ai = a[i]
        for j in range(i + 1, n):
            d = ai - a[j]
            if d < 0:
                d = -d
            if d < best:
                best = d
    print(best)


main()
