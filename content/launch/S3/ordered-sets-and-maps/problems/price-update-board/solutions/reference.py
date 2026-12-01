import sys
from heapq import heappush, heappop

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no sorted set. price maps an id to its price now. lo is a min-heap of
    # (price, id) and hi a min-heap of (-price, id), so both tops break ties by the smaller id.
    # A new price is only pushed; an old pair stays in the heap until it reaches the top, and
    # then it is thrown away because price[id] no longer matches it ("lazy deletion").
    price = {}
    lo = []
    hi = []
    pos = 1
    for k in range(q):
        op = data[pos]
        if op == b"set":
            i = int(data[pos + 1])
            p = int(data[pos + 2])
            pos += 3
            price[i] = p
            heappush(lo, (p, i))
            heappush(hi, (-p, i))                                              # viz: set
            continue
        pos += 1
        if not price:
            out.append("NONE")                                                 # viz: none
        elif op == b"cheapest":
            while price[lo[0][1]] != lo[0][0]:
                heappop(lo)
            out.append(str(lo[0][1]))                                          # viz: cheap
        else:
            while price[hi[0][1]] != -hi[0][0]:
                heappop(hi)
            out.append(str(hi[0][1]))                                          # viz: pricey
    sys.stdout.write("\n".join(out) + "\n")


main()
