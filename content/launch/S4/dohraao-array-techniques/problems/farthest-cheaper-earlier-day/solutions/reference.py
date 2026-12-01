import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # low[i] = cheapest price on days 0..i; high[j] = dearest price on days j..n-1.
    low = a[:]
    for i in range(1, n):
        low[i] = min(low[i - 1], a[i])
    high = a[:]
    for j in range(n - 2, -1, -1):
        high[j] = max(high[j + 1], a[j])
    best = 0
    i = 0
    j = 0
    while i < n and j < n:
        if low[i] <= high[j]:  # some day <= i is at most some day >= j: a gap of j - i works
            best = max(best, j - i)  # viz: fits
            j += 1
        else:
            i += 1  # viz: skip
    sys.stdout.write(f"{best}\n")


main()
