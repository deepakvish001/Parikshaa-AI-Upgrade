import sys
from collections import deque


def seconds_to_rest(places, pawns):
    # pawns[i] is the number of pawns in tray i + 1. Return the number of seconds.
    n = len(pawns)
    if n == 1:
        return 0
    free, have = [0], [0]
    for c in pawns:
        free.append(free[-1] + places - c)
        have.append(have[-1] + c)
    # goal[i]: how many pawns cross from tray i + 1 to tray i in the end
    goal = [min(free[i], have[n] - have[i]) for i in range(n)]
    left = [free[i] - i for i in range(n)]
    right = [have[i] - i for i in range(n)]
    # need[i][side]: the walk starting at j is late when value(j) is on the wrong side of this bound
    need_left = [left[i] - goal[i] for i in range(n)]
    need_right = [-right[i] - goal[i] for i in range(n)]

    def late(t, value, need, order, step):
        # does some gate i see, at most t gates behind it, a j with need[i] + t < value[j]?
        window = deque()
        for i in order:
            while window and value[window[-1]] <= value[i]:
                window.pop()
            window.append(i)
            if (i - window[0]) * step > t:
                window.popleft()
            if value[window[0]] > need[i] + t:
                return True
        return False

    minus = [-v for v in right]
    ahead, back = range(1, n), range(n - 1, 0, -1)

    def ready(t):
        return not late(t, left, need_left, ahead, 1) and not late(t, minus, need_right, back, -1)

    far = 0
    top = -(1 << 60)
    for i in ahead:
        top = max(top, left[i])
        far = max(far, top - need_left[i])  # viz: gate
    top = -(1 << 60)
    for i in back:
        top = max(top, minus[i])
        far = max(far, top - need_right[i])
    if far >= n:
        return far
    low, high = 0, far
    while low < high:
        mid = (low + high) // 2
        if ready(mid):
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(seconds_to_rest(data[1], data[2:]))


main()
