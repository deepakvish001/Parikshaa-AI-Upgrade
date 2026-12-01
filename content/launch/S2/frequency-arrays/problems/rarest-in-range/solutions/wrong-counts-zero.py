import sys


# Wrong: it does not skip empty boxes. A code with count 0 was never issued,
# but 0 is the smallest count, so such a code wins. It also never prints -1.
def rarest_in_range(a, lo, hi):
    cnt = [0] * (hi + 1)
    for x in a:
        if x <= hi:
            cnt[x] += 1
    best = lo
    for v in range(lo, hi + 1):
        if cnt[v] < cnt[best]:
            best = v
    return best


data = sys.stdin.buffer.read().split()
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
print(rarest_in_range(a, lo, hi))
