import sys

# Mistake: finds the first day whose price is above the budget (first true of p[mid] > b) and prints that day.
# That is the day the budget stops working, 1 day too late; with every day affordable it prints n + 1.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    b = int(data[2 + n + k])
    first = n
    lo, hi = 0, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if p[mid] > b:
            first = mid
            hi = mid - 1
        else:
            lo = mid + 1
    out.append(str(first + 1))
print("\n".join(out))
