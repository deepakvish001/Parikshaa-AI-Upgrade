import sys
import heapq


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    batches = sorted((data[2 + 2 * i], data[3 + 2 * i]) for i in range(n))

    def possible(delay):
        ready, i, now = [], 0, 0
        while ready or i < n:
            if not ready:
                now = max(now, batches[i][0])
            while i < n and batches[i][0] <= now:
                heapq.heappush(ready, batches[i][1])
                i += 1
            wait = None
            for r, d in batches[i:]:
                if r >= now + p:
                    break
                if d < ready[0] and d + delay < now + 2 * p:
                    wait = r
                    break
            if wait is not None:
                now = wait
                continue
            now += p
            if now > heapq.heappop(ready) + delay:
                return False
        return True

    small, large = 0, max(0, batches[-1][0] + n * p - min(d for _, d in batches))
    while small < large:
        middle = (small + large) // 2
        if possible(middle):
            large = middle
        else:
            small = middle + 1
    print(small)


main()
