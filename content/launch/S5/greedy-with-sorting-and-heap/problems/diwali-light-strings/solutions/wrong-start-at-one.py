import sys


def strings_needed(xs, length):
    count = 1
    start = xs[0]
    for v in xs:
        if v > start + length:
            count += 1
            start = v
    return count


def shortest_string(pos, k):
    # Wrong: starts the binary search at 1, "a string has some length". But when k strings
    # are enough for the distinct spots, the answer is 0, and this prints 1.
    xs = sorted(pos)
    lo, hi = 1, max(1, xs[-1] - xs[0])
    while lo < hi:
        mid = (lo + hi) // 2
        if strings_needed(xs, mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


data = sys.stdin.buffer.read().split()
t = int(data[0])
p = 1
out = []
for _ in range(t):
    n, k = int(data[p]), int(data[p + 1])
    p += 2
    pos = [int(x) for x in data[p:p + n]]
    p += n
    out.append(str(shortest_string(pos, k)))
sys.stdout.write("\n".join(out) + "\n")
