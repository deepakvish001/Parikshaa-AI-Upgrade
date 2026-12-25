import sys


def last_day(t, w):
    # t is a list of rows. Return the last day, or -1.
    r, c = len(t), len(t[0])
    flat = [v for row in t for v in row]
    size = r * c
    near = [[b for b in (x - c, x + c, x - 1 if x % c else -1, x + 1 if (x + 1) % c else -1) if 0 <= b < size] for x in range(size)]

    def can_cross(day):
        wet = [1 if v <= day else 0 for v in flat]
        best = [size + 1] * size
        queue = deque()
        for x in range(0, size, c):
            best[x] = wet[x]
            if wet[x]:
                queue.append(x)
            else:
                queue.appendleft(x)
        done = bytearray(size)
        while queue:
            x = queue.popleft()
            if done[x]:
                continue
            done[x] = 1
            cost = best[x]
            if cost > w:
                return False
            if x % c == c - 1:
                return True
            for y in near[x]:
                value = cost + wet[y]
                if value < best[y]:
                    best[y] = value
                    if wet[y]:
                        queue.append(y)
                    else:
                        queue.appendleft(y)
        return False

    days = sorted(set(flat))
    lo, hi = 0, len(days)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_cross(days[mid]):  # viz: try
            lo = mid + 1  # viz: yes
        else:
            hi = mid  # viz: no
    return days[lo] - 1 if lo < len(days) else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, w = data[:3]
    print(last_day([data[3 + i * c: 3 + (i + 1) * c] for i in range(r)], w))


from collections import deque

main()
