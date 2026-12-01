import sys


# Wrong: thinks of a shift [l, r) as covering minute r too, so a shift that starts at
# cur + 1 is taken as a smooth handover. A 1-minute gap is never seen.
def fewest_cameras(shifts, T):
    shifts.sort()
    n = len(shifts)
    cur, count, i = 0, 0, 0
    while cur < T:
        reach = cur
        while i < n and shifts[i][0] <= cur + 1:
            reach = max(reach, shifts[i][1])
            i += 1
        if reach == cur:
            return -1
        cur = reach
        count += 1
    return count


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, T = int(data[pos]), int(data[pos + 1])
    pos += 2
    shifts = [(int(data[pos + 2 * k]), int(data[pos + 2 * k + 1])) for k in range(n)]
    pos += 2 * n
    out.append(str(fewest_cameras(shifts, T)))
print("\n".join(out))
