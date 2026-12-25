import sys


def cheapest_shift(a, w, l, r):
    # a and w have n values, l and r have n - 1. Return the smallest total cost.
    at = a[0]
    total = 0
    for i in range(1, len(a)):
        at = min(max(a[i], at + l[i - 1]), at + r[i - 1])
        total += w[i] * abs(at - a[i])
    return total
    left = []
    right = []
    add_left = add_right = 0
    cost = 0
    for i in range(len(a)):
        if i:
            add_left += l[i - 1]
            add_right += r[i - 1]
        x = a[i]
        heappush(left, (add_left - x, w[i]))
        need = w[i]
        while need > 0:
            key, have = left[0]
            top = add_left - key
            take = have if have < need else need
            cost += take * (top - x)  # viz: falling
            heappush(right, (top - add_right, take))
            if have > take:
                heapreplace(left, (key, have - take))
            else:
                heappop(left)
            need -= take
        heappush(right, (x - add_right, w[i]))
        need = w[i]
        while need > 0:
            key, have = right[0]
            bottom = key + add_right
            take = have if have < need else need
            cost += take * (x - bottom)  # viz: rising
            heappush(left, (add_left - bottom, take))
            if have > take:
                heapreplace(right, (key, have - take))
            else:
                heappop(right)
            need -= take
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + 2 * n:2]
    w = data[2:2 + 2 * n:2]
    gaps = data[1 + 2 * n:]
    print(cheapest_shift(a, w, gaps[0::2], gaps[1::2]))


from heapq import heappush, heappop, heapreplace

main()
