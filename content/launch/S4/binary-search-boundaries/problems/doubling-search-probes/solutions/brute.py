import sys

# Plainly correct, written a second way: first list every line the doubling part looks at (1, 2, 4, ... up to and
# including the first line whose number is >= x), then run the plain search as a recursive function on the gap.
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + [int(v) for v in data[2:2 + n]]  # 1-based: a[1..n]


def plain(lo, hi, x):
    # returns (position or -1, looks)
    if lo > hi:
        return -1, 0
    mid = (lo + hi) // 2
    if a[mid] == x:
        return mid, 1
    if a[mid] < x:
        pos, c = plain(mid + 1, hi, x)
    else:
        pos, c = plain(lo, mid - 1, x)
    return pos, c + 1


out = []
for k in range(q):
    x = int(data[2 + n + k])
    probes = []
    p = 1
    stopped = False
    while p <= n:
        probes.append(p)
        if a[p] >= x:
            stopped = True
            break
        p *= 2
    last = p  # the line where the doubling stopped, or the first line past n
    pos, c = plain(last // 2 + 1, min(last, n), x)
    out.append(f"{pos} {len(probes) + c}")
print("\n".join(out))
