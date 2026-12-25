import sys


def calm_stretches(a, d, m):
    # Return how many stretches of at least m readings have max - min <= d.
    high, low = deque(), deque()
    left, total = 0, 0
    for right, x in enumerate(a):
        while high and a[high[-1]] <= x:
            high.pop()
        high.append(right)
        while low and a[low[-1]] >= x:
            low.pop()
        low.append(right)
        while a[high[0]] - a[low[0]] > d:
            left = right
            if high[0] < left:
                high.popleft()
            if low[0] < left:
                low.popleft()
        total += max(0, right - left + 2 - m)  # viz: count
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(calm_stretches(data[3:], data[1], data[2]))


from collections import deque

main()
