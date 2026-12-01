import sys

# Mistake: forgets that every shop needs at least 1 bag. With fewer than n bags no size works,
# but this program still searches 1..max(a), finds nothing, and prints max(a) with its count.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]


def bags_at(p):
    total = 0
    for x in a:
        total += (x + p - 1) // p
        if total > t:
            return total
    return total


lo, hi = 1, max(a)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if bags_at(mid) <= t:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans, bags_at(ans))
