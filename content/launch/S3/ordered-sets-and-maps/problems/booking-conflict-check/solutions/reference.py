import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Python has no TreeMap. starts and ends hold the accepted bookings sorted by start; since
    # they never overlap, ends is sorted too. bisect_left(starts, l) is the first booking that
    # starts at or after l (C++ lower_bound); the one before it is the last that starts before l.
    starts = []
    ends = []
    for j in range(n):
        l = int(data[1 + 2 * j])
        r = int(data[2 + 2 * j])
        i = bisect_left(starts, l)
        clash = (i < len(starts) and starts[i] < r) or (i > 0 and ends[i - 1] > l)
        if clash:
            out.append("REJECT")                                               # viz: reject
        else:
            starts.insert(i, l)
            ends.insert(i, r)
            out.append("ACCEPT")                                               # viz: accept
    sys.stdout.write("\n".join(out) + "\n")


main()
