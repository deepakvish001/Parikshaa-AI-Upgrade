import sys
from functools import cmp_to_key


def sunlit_lamps(x, h, p, d):
    # x, h: the cranes from west to east. p[k], d[k]: moment k. Return the list of counts.
    stack, limits = [], []
    always = 0
    for j in range(len(x)):
        while len(stack) >= 2:
            a, b = stack[-2], stack[-1]
            if (h[a] - h[j]) * (x[j] - x[b]) < (h[b] - h[j]) * (x[j] - x[a]):
                break
            stack.pop()
        rise, run = -1, 1
        if stack:
            rise, run = h[stack[-1]] - h[j], x[j] - x[stack[-1]]
        if rise < 0:
            always += 1
        else:
            limits.append((rise, run))
        stack.append(j)  # viz: add
    limits.sort(key=cmp_to_key(lambda s, t: s[0] * t[1] - t[0] * s[1]))
    counts = []
    for up, along in zip(p, d):
        low, high = 0, len(limits)
        while low < high:
            mid = (low + high) // 2
            if limits[mid][0] * along < up * limits[mid][1]:
                low = mid + 1
            else:
                high = mid
        counts.append(always + low)
    return counts


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    x = data[2:2 + 2 * n:2]
    h = data[3:2 + 2 * n:2]
    rest = data[2 + 2 * n:]
    print(*sunlit_lamps(x, h, rest[0:2 * q:2], rest[1:2 * q:2]))


main()
