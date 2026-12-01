import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = min(a), max(a)
    if n == 1 or lo == hi:
        print(0)
        return
    # n buckets: value v goes to bucket (v - lo) * (n - 1) // (hi - lo), so lo is in bucket 0 and hi in bucket n - 1.
    # Two values in one bucket differ by less than (hi - lo) / (n - 1), and the widest gap is at least that much,
    # so the widest gap is always between two buckets: from the largest value of one to the smallest of the next.
    cnt = [0] * n
    bmin = [0] * n
    bmax = [0] * n
    for v in a:
        b = (v - lo) * (n - 1) // (hi - lo)
        if cnt[b] == 0:
            bmin[b] = v
            bmax[b] = v
        else:
            bmin[b] = min(bmin[b], v)
            bmax[b] = max(bmax[b], v)
        cnt[b] += 1   # viz: put
    best = 0
    prev = bmax[0]   # bucket 0 is never empty: it holds lo
    for b in range(1, n):
        if cnt[b] == 0:
            continue   # an empty bucket: the gap simply runs over it
        gap = bmin[b] - prev
        best = max(best, gap)   # viz: gap
        prev = bmax[b]
    print(best)


main()
