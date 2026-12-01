import sys

# Bug: correct, but slow. For every split it adds up both sides again from scratch,
# so 1 test costs about n * n = 6.4 * 10^9 additions for n = 80000.
def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best = -1
    best_k = 0
    for k in range(1, n):
        left = 0
        for i in range(k):
            left += a[i]
        right = 0
        for i in range(k, n):
            right += a[i]
        gap = abs(left - right)
        if best < 0 or gap < best:
            best = gap
            best_k = k
    print(best, best_k)


main()
