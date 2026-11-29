import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Python has no TreeMap. starts is the sorted list of block starts, and ends[i] is the end of
    # the block that starts at starts[i]: together they play the part of map<start, end>.
    # Python ints never overflow, so total needs no care here.
    starts = []
    ends = []
    total = 0
    for t in range(n):
        l = int(data[1 + 2 * t])
        r = int(data[2 + 2 * t])
        i = bisect_right(starts, l)   # upper_bound: the first block that starts after l
        if i > 0 and ends[i - 1] >= l - 1:
            i -= 1   # viz: back
        j = i
        while j < len(starts) and starts[j] <= r + 1:
            l = min(l, starts[j])
            r = max(r, ends[j])
            total -= ends[j] - starts[j] + 1
            j += 1   # viz: eat
        del starts[i:j]
        del ends[i:j]
        starts.insert(i, l)
        ends.insert(i, r)
        total += r - l + 1
        out.append(f"{len(starts)} {total}")   # viz: put
    sys.stdout.write("\n".join(out) + "\n")


main()
