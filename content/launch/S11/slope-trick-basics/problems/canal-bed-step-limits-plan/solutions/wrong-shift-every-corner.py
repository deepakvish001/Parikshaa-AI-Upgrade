import sys


def bed_plan(a, lo, hi):
    # lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Return (work, list of heights).
    n = len(a)
    left, right = [], []
    shift_left = shift_right = work = 0
    best = [0] * n
    for i in range(n - 1, -1, -1):
        if i < n - 1:
            left[:] = [v + hi[i] for v in left]
            right[:] = [v - lo[i] for v in right]
        x = a[i]
        if left and x < shift_left - left[0]:
            top = shift_left - left[0]
            work += top - x
            heapq.heappushpop(left, shift_left - x)
            heapq.heappush(left, shift_left - x)
            heapq.heappush(right, top - shift_right)
        elif right and x > right[0] + shift_right:
            top = right[0] + shift_right
            work += x - top
            heapq.heappushpop(right, x - shift_right)
            heapq.heappush(right, x - shift_right)
            heapq.heappush(left, shift_left - top)
        else:
            heapq.heappush(left, shift_left - x)
            heapq.heappush(right, x - shift_right)
        best[i] = shift_left - left[0]  # viz: back
    h = [best[0]]
    for i in range(1, n):
        h.append(min(max(best[i], h[-1] + lo[i - 1]), h[-1] + hi[i - 1]))
    return work, h


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    lo = [int(x) for x in data[n + 1:2 * n]]
    hi = [int(x) for x in data[2 * n:3 * n - 1]]
    work, h = bed_plan(a, lo, hi)
    print(work)
    print(*h)


import heapq

main()
