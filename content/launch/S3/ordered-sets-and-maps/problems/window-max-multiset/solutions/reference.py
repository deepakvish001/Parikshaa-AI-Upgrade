import sys
from heapq import heappop, heappush

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    # Python has no multiset. cnt counts the copies of each value in the window. A min-heap and
    # a max-heap (values negated) hold the values; a heap top that is no longer in cnt has left
    # the window and is popped only when we look at it (lazy deletion).
    cnt = {}
    low, high = [], []
    for i in range(n):
        if i >= k:
            y = a[i - k]
            if cnt[y] == 1:
                del cnt[y]                                                     # viz: leave
            else:
                cnt[y] -= 1                                                    # viz: leave
        x = a[i]
        c = cnt.get(x, 0)
        if c == 0:
            heappush(low, x)
            heappush(high, -x)
        cnt[x] = c + 1
        if i >= k - 1:
            while low[0] not in cnt:
                heappop(low)
            while -high[0] not in cnt:
                heappop(high)
            out.append(-high[0] - low[0])                                      # viz: spread
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
