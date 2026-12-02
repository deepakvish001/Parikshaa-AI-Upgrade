import sys


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    days = []   # every review day, 4 per mistake
    for i in range(m):
        d = int(data[2 + i])
        days.extend((d + 1, d + 3, d + 7, d + 21))   # viz: mistake
    days.sort()
    total = len(days)   # viz: sorted
    out = []
    pos = 2 + m
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # first index with days[i] >= l (total if there is none)
        lo, hi, first = 0, total - 1, total
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if days[mid] >= l:
                first = mid
                hi = mid - 1
            else:
                lo = mid + 1
        # last index with days[i] <= r (-1 if there is none)
        lo, hi, last = 0, total - 1, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if days[mid] <= r:
                last = mid
                lo = mid + 1
            else:
                hi = mid - 1
        ans = last - first + 1
        out.append(ans)   # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
