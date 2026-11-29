import sys
from heapq import heappop, heappush

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # Python has no multiset. cnt counts the copies of each bid on the board. A min-heap and a
    # max-heap (values stored negated) give the ends; a heap top whose count is 0 was removed
    # earlier, so it is popped only when an extremes line looks at it (lazy deletion).
    cnt = {}
    low, high = [], []
    size = 0
    pos = 1
    for k in range(q):
        op = data[pos]
        pos += 1
        if op == b"extremes":
            if size == 0:
                line = "EMPTY"
            else:
                while low[0] not in cnt:
                    heappop(low)
                while -high[0] not in cnt:
                    heappop(high)
                line = f"{low[0]} {-high[0]}"
            out.append(line)                                      # viz: show
            continue
        x = int(data[pos])
        pos += 1
        if op == b"add":
            cnt[x] = cnt.get(x, 0) + 1
            heappush(low, x)
            heappush(high, -x)
            size += 1                                             # viz: add
        else:
            cnt[x] -= 1
            if cnt[x] == 0:
                del cnt[x]
            size -= 1                                             # viz: remove
    sys.stdout.write("\n".join(out) + "\n")


main()
