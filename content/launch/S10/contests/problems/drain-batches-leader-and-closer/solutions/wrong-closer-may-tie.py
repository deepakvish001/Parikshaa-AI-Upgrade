import sys


def drain_plans(m, low, high):
    # m[0..n-1] are the memories, low and high are L and K. Return the count modulo 1000000007.
    mod = 1000000007
    n = len(m)
    ways = [1] + [0] * n
    tall = []
    total = [0]
    small = []
    for end in range(1, n + 1):
        value = m[end - 1]
        while tall and m[tall[-1] - 1] <= value:
            tall.pop()
            total.pop()
        tall.append(end)
        total.append((total[-1] + ways[end - 1]) % mod)
        while small and m[small[-1] - 1] >= value:
            small.pop()
        wall = small[-1] if small else 0
        small.append(end)
        left = bisect.bisect_left(tall, max(wall + 1, end - high + 1))
        right = bisect.bisect_right(tall, end - low + 1)
        if right > left:
            ways[end] = (total[right] - total[left]) % mod  # viz: add
        else:
            ways[end] = 0  # viz: none
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[:3]
    print(drain_plans(data[3:], low, high))


import bisect
main()
