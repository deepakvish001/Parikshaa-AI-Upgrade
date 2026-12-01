import sys

# Mistake: starts the search at lo = 1 and the check never asks whether a parcel fits at all.
# With a capacity below the heaviest parcel, that parcel "starts a new day" and rides overloaded,
# so a tempo that is too small seems to work.
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]


def days_at(cap):
    days, load = 1, 0
    for x in w:
        if load + x > cap:
            days, load = days + 1, x
        else:
            load += x
    return days


lo, hi = 1, sum(w)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if days_at(mid) <= d:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
print(ans)
