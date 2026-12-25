import sys


def fits(total, size, k, g):
    n = len(total) - 1
    at, blocks = 0, 0
    while at < n:
        end = at
        while end < n and total[end + 1] - total[at] <= size:
            end += 1
        if n - end < g and end < n:
            end = n - g
        if end - at < g or total[end] - total[at] > size:
            return False
        at = end
        blocks += 1
    return blocks <= k
    far = n + 1
    used = [0] + [far] * n
    window = deque()
    low = 0
    for end in range(g, n + 1):
        start = end - g
        value = used[start]
        if value < far:
            while window and used[window[-1]] >= value:
                window.pop()
            window.append(start)
        while total[end] - total[low] > size:
            low += 1
        while window and window[0] < low:
            window.popleft()
        if window:
            used[end] = used[window[0]] + 1
    return used[n] <= k


def smallest_cylinder(need, k, g):
    # Return the smallest size such that the hours split into at most k blocks of at least g hours each.
    total = [0]
    for litres in need:
        total.append(total[-1] + litres)
    low, high = 0, total[-1]
    while high - low > 1:
        mid = (low + high) // 2
        if fits(total, mid, k, g):  # viz: try
            high = mid
        else:
            low = mid
    return high


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_cylinder(data[3:], data[1], data[2]))


from collections import deque
main()
