import sys


def metal_range(n, r, beep, opened):
    # beep and opened are strings of 0 and 1. Return (fewest, most), or None.
    silent = [0] * (n + 1)
    for i in range(n):
        silent[i + 1] = silent[i] + (beep[i] == "0")
    last = [-1] * n
    most = 0
    at = -1
    for i in range(n):
        if opened[i] == "0" and silent[min(n, i + r + 1)] == silent[max(0, i - r)]:
            at = i
            most += 1
        last[i] = at
    reach = [0] * (n + 1)
    for i in range(n):
        reach[i + 1] = reach[i] + (last[i] == i)
    for i in range(n):
        if beep[i] == "1" and reach[min(n, i + r + 1)] == reach[max(0, i - r)]:
            return None
    return sum((len(run) + 2 * r) // (2 * r + 1) for run in beep.split("0") if run), most


def main():
    data = sys.stdin.read().split()
    result = metal_range(int(data[0]), int(data[1]), data[2], data[3])
    if result is None:
        print(-1)
    else:
        print(*result)


main()
