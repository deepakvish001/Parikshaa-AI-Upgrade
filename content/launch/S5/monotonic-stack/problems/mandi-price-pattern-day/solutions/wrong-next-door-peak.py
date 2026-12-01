import sys


# Wrong: only tries the day just before k as the peak. In 2 5 1 3 the peak 5 is two days
# before the 3, and the day just before (1) is lower, so it misses day 4.
def first_settle_day(a):
    lowest = 10**9
    for k in range(1, len(a)):
        # lowest = the lowest price before day k - 1
        if a[k - 1] > a[k] and lowest < a[k]:
            return k + 1
        lowest = min(lowest, a[k - 1])
    return -1


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(first_settle_day(a)))
print("\n".join(out))
