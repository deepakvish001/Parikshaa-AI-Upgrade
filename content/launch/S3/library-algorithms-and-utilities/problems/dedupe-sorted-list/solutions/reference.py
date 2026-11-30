import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    a.sort()                                                                   # viz: sort
    # Like C++ unique on a sorted list: keep a value only when it differs from the one before it.
    # (sorted(set(a)) gives the same list in 1 line.)
    vals = []
    for v in a:
        if not vals or vals[-1] != v:
            vals.append(v)                                                     # viz: keep
    out.append(str(len(vals)))
    out.append(" ".join(map(str, vals)))
    d = len(vals)
    for j in range(q):
        x = int(data[2 + n + j])
        # bisect_left is lower_bound: the first position with vals[i] >= x.
        i = bisect_left(vals, x)
        out.append(str(i + 1) if i < d and vals[i] == x else "ABSENT")         # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
