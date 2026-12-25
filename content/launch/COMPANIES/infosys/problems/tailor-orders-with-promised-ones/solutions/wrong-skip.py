import sys


def plan_orders(n, d, D, m):
    # Return (count, total time), or None when the promised orders cannot be on time.
    order = sorted(range(n), key=lambda i: D[i])
    free = []
    time = count = 0
    for i in order:
        if time + d[i] <= D[i]:
            time += d[i]
            count += 1
        elif m[i]:
            return None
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
