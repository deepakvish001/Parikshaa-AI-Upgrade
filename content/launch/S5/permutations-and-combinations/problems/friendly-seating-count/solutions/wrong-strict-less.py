import sys

sys.setrecursionlimit(10000)


# Wrong: cuts when the difference is d or more, so neighbours that differ by exactly d
# are not allowed ("at most d" read as "less than d").
def count_seatings(h, d, used, last, placed):
    n = len(h)
    if placed == n:
        return 1
    total = 0
    for i in range(n):
        if used[i]:
            continue
        if last != -1 and abs(h[i] - h[last]) >= d:
            continue
        used[i] = True
        total += count_seatings(h, d, used, i, placed + 1)
        used[i] = False
    return total


data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
print(count_seatings(h, d, [False] * n, -1, 0))
