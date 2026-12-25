import sys
import heapq
from bisect import bisect_right


def closing_minute(p, r, d):
    # every lot needs p minutes; lot i arrives at r[i] and must be done by d[i]
    n = len(r)
    lots = sorted(zip(r, d))
    dues = sorted(set(d))
    start = dues[:]
    number = {x: k for k, x in enumerate(dues)}
    lows, highs = [], []  # gaps (low, high): no start strictly inside; stored as -high for bisect
    first = len(dues)
    i = n - 1
    while i >= 0:
        release = lots[i][0]
        while i >= 0 and lots[i][0] == release:
            k = number[lots[i][1]]
            first = min(first, k)
            for j in range(k, len(dues)):
                s = start[j] - p
                if highs:
                    g = bisect_right(highs, -s - 1) - 1
                    if g >= 0 and lows[g] < s:
                        s = lows[g]
                start[j] = s
            i -= 1
        latest = min(start[first:])
        if latest < release:
            return -1
        if latest < release + p:  # viz: gap
            low, high = latest - p + 1, release
            while highs and high > lows[-1]:
                high = max(high, -highs.pop())
                lows.pop()
            lows.append(low)
            highs.append(-high)

    now, at, gap = 0, 0, len(lows) - 1
    waiting = []
    for _ in range(n):
        if not waiting:
            now = max(now, lots[at][0])
        while gap >= 0 and -highs[gap] <= now:
            gap -= 1
        if gap >= 0 and lows[gap] < now:
            now = -highs[gap]
        while at < n and lots[at][0] <= now:
            heapq.heappush(waiting, lots[at][1])
            at += 1
        due = heapq.heappop(waiting)
        if now + p > due:  # viz: weigh
            return -1
        now += p
    return now


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(closing_minute(data[1], data[2::2], data[3::2]))


main()
