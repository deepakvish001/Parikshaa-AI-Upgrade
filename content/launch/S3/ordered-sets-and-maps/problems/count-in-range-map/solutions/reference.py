import sys
from bisect import bisect_left, bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no TreeMap. keys is the sorted list of different weights, and cnts[j] is the
    # number of boxes that weigh keys[j]. The weights in [l, r] are keys[a:b] with
    # a = bisect_left(keys, l) and b = bisect_right(keys, r); there are at most 1000 of them.
    keys = []
    cnts = []
    pos = 1
    for k in range(q):
        if data[pos] == b"add":
            x = int(data[pos + 1])
            pos += 2
            j = bisect_left(keys, x)
            if j == len(keys) or keys[j] != x:
                keys.insert(j, x)
                cnts.insert(j, 0)
            cnts[j] += 1                                                       # viz: add
        else:
            l = int(data[pos + 1])
            r = int(data[pos + 2])
            pos += 3
            a = bisect_left(keys, l)
            b = bisect_right(keys, r)
            out.append(str(sum(cnts[a:b])))                                    # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
