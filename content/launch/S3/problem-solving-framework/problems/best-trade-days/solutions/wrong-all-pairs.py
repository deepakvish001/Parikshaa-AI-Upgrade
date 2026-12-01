import sys

# Bug: correct, but slow. It checks every pair of days, about n * n / 2 = 3.2 * 10^9
# pairs for n = 80000.
def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    best, buy, sell = 0, 0, 0
    for i in range(n):
        pi = p[i]
        for j in range(i + 1, n):
            if p[j] - pi > best:
                best, buy, sell = p[j] - pi, i + 1, j + 1
    print(best, buy, sell)


main()
