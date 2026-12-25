import sys
from heapq import heappush, heappop


def fewest_per_hook(n, arcs):
    # arcs[i] = (l, r), going forward from l to r. Return the smallest c.
    jobs = []
    for l, r in arcs:
        end = r if r >= l else r + n
        jobs.append((l, end))
        jobs.append((l + n, end + n))
    jobs.sort()

    def enough(c):
        waiting = []
        i, hook = 0, 0
        while i < len(jobs) or waiting:
            if not waiting:
                hook = jobs[i][0]
            while i < len(jobs) and jobs[i][0] <= hook:
                heappush(waiting, (i, jobs[i][1]))
                i += 1
            for _ in range(c):
                if not waiting:
                    break
                if heappop(waiting)[1] < hook:
                    return False
            hook += 1  # viz: hook
        return True

    low, high = (len(arcs) + n - 1) // n, len(arcs)
    while low < high:
        mid = (low + high) // 2
        if enough(mid):  # viz: try
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    arcs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(k)]
    print(fewest_per_hook(n, arcs))


main()
