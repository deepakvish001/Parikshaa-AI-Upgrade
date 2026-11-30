import sys
from bisect import bisect_left, bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    vals = [int(v) for v in data[2:2 + n]]
    vals.sort()                                                                # viz: sorted
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        lo = bisect_left(vals, l)   # first amount >= l
        hi = bisect_right(vals, r)  # first amount > r
        out.append(str(hi - lo))                                               # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
