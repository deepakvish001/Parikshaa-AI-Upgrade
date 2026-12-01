import sys

# Mistake: runs the greedy check on the stalls in input order, without sorting them first.


def cows_that_fit(x, c, d):
    placed = 1
    last = x[0]
    for i in range(1, len(x)):
        if x[i] - last >= d:
            placed += 1
            last = x[i]
            if placed == c:
                break
    return placed


data = sys.stdin.buffer.read().split()
n, c = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
lo, hi = 0, max(0, (x[-1] - x[0]) // (c - 1))
ans = 0
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if cows_that_fit(x, c, mid) >= c:
        ans = mid
        lo = mid + 1
    else:
        hi = mid - 1
print(ans)
