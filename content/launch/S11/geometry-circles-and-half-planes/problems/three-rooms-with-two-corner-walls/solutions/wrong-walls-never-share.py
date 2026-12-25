import sys


def best_smallest_room(corners):
    # corners: list of (x, y), counter-clockwise. Return twice the area of the smallest room.
    n = len(corners)
    ox, oy = corners[0]
    vx = [x - ox for x, y in corners] * 3
    vy = [y - oy for x, y in corners] * 3
    pre = [0] * (3 * n + 1)
    for i in range(3 * n - 1):
        pre[i + 1] = pre[i] + vx[i] * vy[i + 1] - vy[i] * vx[i + 1]
    total = pre[n]

    def possible(need):
        end = [0] * (2 * n)
        size = [0] * (2 * n)
        j = 0
        for i in range(2 * n):
            if j <= i:
                j = i + 1
            x, y, base = vx[i], vy[i], pre[i]
            while True:
                cap = pre[j] - base + vx[j] * y - vy[j] * x
                if cap >= need:
                    break
                j += 1
            end[i] = j
            size[i] = cap
        window = deque()
        k = 0
        room = total - need
        for i in range(n):
            limit = i + n - 1
            while k < 2 * n and end[k] <= limit:
                while window and size[window[-1]] >= size[k]:
                    window.pop()
                window.append(k)
                k += 1
            first = end[i] + 1
            while window and window[0] < first:
                window.popleft()
            if window and size[i] + size[window[0]] <= room:
                return True
        return False

    low, high = 1, total // 3
    while low < high:
        mid = (low + high + 1) // 2
        if possible(mid):
            low = mid  # viz: up
        else:
            high = mid - 1  # viz: down
    return low


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    corners = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    print(best_smallest_room(corners))


from collections import deque

main()
