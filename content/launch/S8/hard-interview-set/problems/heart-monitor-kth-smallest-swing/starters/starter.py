from collections import deque


def windows_within(a, limit):
    high, low = deque(), deque()
    left = total = 0
    for right, x in enumerate(a):
        while high and a[high[-1]] <= x:
            high.pop()
        high.append(right)
        while low and a[low[-1]] >= x:
            low.pop()
        low.append(right)
        while a[high[0]] - a[low[0]] > limit:
            left += 1
            if high[0] < left:
                high.popleft()
            if low[0] < left:
                low.popleft()
        total += right - left + 1
    return total


def kth_swing(pulse, k):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
