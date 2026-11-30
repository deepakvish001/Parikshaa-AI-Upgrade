import sys
from bisect import bisect_right, insort

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no TreeMap. cnt maps a price to its number of tickets, and keys is the sorted
    # list of the prices that have at least 1 ticket. A price enters keys with its 1st ticket
    # and leaves with its last; bisect_right(keys, x) is the position of the smallest price > x.
    cnt = {}
    keys = []
    pos = 1
    for k in range(q):
        op = data[pos]
        x = int(data[pos + 1])
        pos += 2
        if op == b"add":
            c = cnt.get(x, 0)
            if c == 0:
                insort(keys, x)
            cnt[x] = c + 1                                                     # viz: add
        elif op == b"sell":
            c = cnt.get(x, 0)
            if c == 0:
                out.append("NO")                                               # viz: nosale
            else:
                if c == 1:
                    del cnt[x]
                    keys.pop(bisect_right(keys, x) - 1)
                else:
                    cnt[x] = c - 1
                out.append("YES")                                              # viz: sold
        elif op == b"count":
            out.append(str(cnt.get(x, 0)))                                     # viz: count
        else:
            i = bisect_right(keys, x)
            out.append(str(keys[i]) if i < len(keys) else "NONE")              # viz: above
    sys.stdout.write("\n".join(out) + "\n")


main()
