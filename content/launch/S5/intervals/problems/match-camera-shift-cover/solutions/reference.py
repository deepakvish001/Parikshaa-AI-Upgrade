import sys


def fewest_cameras(shifts, T):
    # Greedy: sort by start. [0, cur) is already covered. Among the shifts that start at or
    # before cur (touching is a smooth handover), take the one that reaches farthest.
    shifts.sort()
    n = len(shifts)
    cur = 0
    count = 0
    i = 0
    while cur < T:
        reach = cur
        while i < n and shifts[i][0] <= cur:
            l, r = shifts[i]
            reach = max(reach, r)  # viz: look
            i += 1
        if reach == cur:
            return -1  # viz: gap
        cur = reach
        count += 1  # viz: pick
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, T = int(data[pos]), int(data[pos + 1])
        pos += 2
        shifts = []
        for _ in range(n):
            shifts.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        out.append(str(fewest_cameras(shifts, T)))
    sys.stdout.write("\n".join(out) + "\n")


main()
