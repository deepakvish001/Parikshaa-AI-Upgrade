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
        free = opened[i] == "0"
        for j in range(max(0, i - r), min(n, i + r + 1)):
            if beep[j] == "0":
                free = False
        if free:
            at = i
            most += 1
        last[i] = at
    fewest = 0
    chosen = -10**9
    for i in range(n):
        if beep[i] == "1" and chosen < i - r:
            chosen = last[min(n - 1, i + r)]  # viz: pick
            if chosen < 0 or chosen < i - r:
                return None
            fewest += 1  # viz: count
    return fewest, most


def main():
    data = sys.stdin.read().split()
    result = metal_range(int(data[0]), int(data[1]), data[2], data[3])
    if result is None:
        print(-1)
    else:
        print(*result)


main()
