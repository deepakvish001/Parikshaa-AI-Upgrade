import sys

# Wrong: a new closure joins only stretches it really overlaps (start < r and end > l), so
# closed stretches that just touch, like [0, 5) and [5, 9), are kept as two stretches.
from bisect import bisect_left, bisect_right


def closure_register(ops):
    # The closed road is kept as disjoint stretches, sorted by start, in two parallel lists.
    # Closed stretches that touch are always joined, so no two kept stretches overlap or
    # touch, and the ends are sorted too.
    starts, ends = [], []
    total = 0
    out = []
    for k, op in enumerate(ops):
        kind = op[0]
        if kind == "C":
            l, r = op[1], op[2]
            # join every stretch with start <= r and end >= l (touching joins)
            hi = bisect_left(starts, r)
            lo = hi
            while lo > 0 and ends[lo - 1] > l:
                lo -= 1
            if lo < hi:
                l = min(l, starts[lo])
                r = max(r, ends[hi - 1])
                for j in range(lo, hi):
                    total -= ends[j] - starts[j]
            starts[lo:hi] = [l]
            ends[lo:hi] = [r]
            total += r - l
            line = f"{len(starts)} {total}"
        elif kind == "O":
            l, r = op[1], op[2]
            # cut every stretch with start < r and end > l (a stretch that only touches is not hit)
            hi = bisect_left(starts, r)
            lo = hi
            while lo > 0 and ends[lo - 1] > l:
                lo -= 1
            if lo < hi:
                ns, ne = [], []
                if starts[lo] < l:  # the first stretch sticks out on the left: keep that part
                    ns.append(starts[lo])
                    ne.append(l)
                if ends[hi - 1] > r:  # the last stretch sticks out on the right: keep that part
                    ns.append(r)
                    ne.append(ends[hi - 1])
                for j in range(lo, hi):
                    total -= ends[j] - starts[j]
                for a, b in zip(ns, ne):
                    total += b - a
                starts[lo:hi] = ns
                ends[lo:hi] = ne
            line = f"{len(starts)} {total}"
        else:
            p = op[1]
            i = bisect_right(starts, p) - 1  # the last stretch that starts at or before p
            if i >= 0 and ends[i] > p:
                line = f"{starts[i]} {ends[i]}"
            else:
                line = "-1"
        count = len(starts)
        out.append(line)  
    return out


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    ops = []
    pos = 1
    for _ in range(q):
        kind = data[pos].decode()
        if kind == "Q":
            ops.append((kind, int(data[pos + 1])))
            pos += 2
        else:
            ops.append((kind, int(data[pos + 1]), int(data[pos + 2])))
            pos += 3
    sys.stdout.write("\n".join(closure_register(ops)) + "\n")


main()
