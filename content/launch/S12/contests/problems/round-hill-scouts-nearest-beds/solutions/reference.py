import sys
from collections import deque


def shortest_walk(n, scouts, beds):
    if sum(scouts) > sum(beds):
        return -1
    have = [0]
    for x in scouts * 3:
        have.append(have[-1] + x)
    room = [0]
    for x in beds * 3:
        room.append(room[-1] + x)

    def fits(d):
        width = n - 2 * d - 1
        if width <= 0:
            return True
        window = deque()
        for r in range(n, 2 * n + width - 1):
            if r < 2 * n:
                start = have[r] - room[r - d]
                while window and window[-1][0] >= start:
                    window.pop()
                window.append((start, r))
            while window[0][1] <= r - width:
                window.popleft()
            short = have[r + 1] - room[r + d + 1] - window[0][0]  # viz: arc
            if short > 0:
                return False
        return True

    low, high = 0, n // 2
    while low < high:
        mid = (low + high) // 2
        if fits(mid):
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(shortest_walk(n, data[1:n + 1], data[n + 1:]))


main()
