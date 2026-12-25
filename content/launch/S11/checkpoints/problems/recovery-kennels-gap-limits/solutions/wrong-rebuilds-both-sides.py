import sys
import heapq


def min_shift(x, lo, hi):
    left, right = [], []
    add_left = add_right = 0
    cost = 0
    for i in range(len(x)):
        if i > 0:
            left = [v - lo[i - 1] for v in left]
            right = [v + hi[i - 1] for v in right]
        p = x[i]
        if left and p < add_left - left[0]:
            top = add_left - heapq.heappushpop(left, add_left - p)
            heapq.heappush(left, add_left - p)
            heapq.heappush(right, top - add_right)
            cost += top - p
        elif right and p > right[0] + add_right:
            top = heapq.heappushpop(right, p - add_right) + add_right
            heapq.heappush(right, p - add_right)
            heapq.heappush(left, add_left - top)
            cost += p - top
        else:
            heapq.heappush(left, add_left - p)
            heapq.heappush(right, p - add_right)
        flat = [add_left - left[0], right[0] + add_right]  # viz: kennel
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = data[1 : n + 1]
    rest = data[n + 1 :]
    print(min_shift(x, rest[0::2], rest[1::2]))


main()
