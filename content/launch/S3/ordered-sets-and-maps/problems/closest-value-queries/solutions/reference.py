import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no TreeSet. vals is the board as a sorted list. bisect_left(vals, v) is the
    # position of the smallest value >= v (C++ lower_bound); the value just before it is the
    # largest value < v. Python ints never overflow, so the distances are always exact.
    vals = []
    pos = 1
    for k in range(q):
        op = data[pos]
        v = int(data[pos + 1])
        pos += 2
        i = bisect_left(vals, v)
        found = i < len(vals) and vals[i] == v
        if op == b"insert":
            if not found:
                vals.insert(i, v)                                              # viz: insert
        elif op == b"erase":
            if found:
                vals.pop(i)                                                    # viz: erase
        elif not vals:
            out.append("NONE")                                                 # viz: none
        else:
            below = vals[i - 1] if i > 0 else None
            above = vals[i] if i < len(vals) else None
            if above is None or (below is not None and v - below <= above - v):
                best = below
            else:
                best = above
            out.append(str(best))                                              # viz: pick
    sys.stdout.write("\n".join(out) + "\n")


main()
