import sys
from bisect import bisect_left

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no TreeSet. vals is the set as a sorted list. bisect_left(vals, x) is the
    # position of the smallest value >= x (C++ lower_bound). a walks left from just below it and
    # b walks right from it: each step takes the nearer of vals[a] and vals[b], the left one on a
    # tie, because it is the smaller value. Python ints never overflow.
    vals = []
    pos = 1
    for _ in range(q):
        op = data[pos]
        x = int(data[pos + 1])
        if op == b"insert":
            i = bisect_left(vals, x)
            if i == len(vals) or vals[i] != x:
                vals.insert(i, x)
            pos += 2
        elif op == b"erase":
            i = bisect_left(vals, x)
            if i < len(vals) and vals[i] == x:
                vals.pop(i)
            pos += 2
        else:
            k = int(data[pos + 2])
            pos += 3
            if not vals:
                out.append("NONE")   # viz: none
                continue
            a = bisect_left(vals, x) - 1
            b = a + 1
            got = []
            while len(got) < k and (a >= 0 or b < len(vals)):
                if b == len(vals) or (a >= 0 and x - vals[a] <= vals[b] - x):
                    p = a   # the left one: nearer, or a tie and smaller
                    a -= 1
                else:
                    p = b
                    b += 1
                w = vals[p]
                got.append(w)   # viz: pick
            out.append(" ".join(map(str, got)))   # viz: line
    sys.stdout.write("\n".join(out) + "\n")


main()
