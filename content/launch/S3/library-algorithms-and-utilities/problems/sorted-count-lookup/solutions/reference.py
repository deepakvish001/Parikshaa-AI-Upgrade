import sys
from bisect import bisect_left, bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # The prices are already sorted, so every copy of x sits in one block.
    # bisect_left finds where the block starts, bisect_right where it ends;
    # the count is the difference. Both are O(log n).
    a = list(map(int, data[2:2 + n]))
    for j in range(q):
        x = int(data[2 + n + j])
        lo = bisect_left(a, x)
        hi = bisect_right(a, x)
        if hi > lo:
            out.append(str(hi - lo))                              # viz: found
        else:
            out.append("0")                                       # viz: missing
    sys.stdout.write("\n".join(out) + "\n")


main()
