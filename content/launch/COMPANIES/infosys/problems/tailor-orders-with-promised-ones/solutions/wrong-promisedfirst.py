import sys


def plan_orders(n, d, D, m):
    # Return (count, total time), or None when the promised orders cannot be on time.
    order = sorted(range(n), key=lambda i: (1 - m[i], D[i]))
    free = []
    time = count = 0
    for i in order:
        time += d[i]
        count += 1
        if not m[i]:
            heapq.heappush(free, -d[i])  # viz: take
        while time > D[i]:
            if not free:
                return None
            time += heapq.heappop(free)  # viz: drop
            count -= 1
    return count, time


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = list(map(int, data[1:]))
    ans = plan_orders(n, nums[0::3], nums[1::3], nums[2::3])
    if ans is None:
        print(-1)
    else:
        print(ans[0], ans[1])


import heapq
main()
