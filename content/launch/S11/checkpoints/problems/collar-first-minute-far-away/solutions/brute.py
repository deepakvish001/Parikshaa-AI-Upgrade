import sys


def main():
    data = sys.stdin.read().split()
    d, s = int(data[0]), data[1]
    step = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}
    dx = sum(step[c][0] for c in s)
    dy = sum(step[c][1] for c in s)
    drift = abs(dx) + abs(dy)
    n = len(s)
    skip = 0
    if drift:
        skip = max(0, (d - n - 1) // drift)
    x, y = skip * dx, skip * dy
    minute = skip * n
    last = skip + (2 * n + 3 if drift else 1)
    for day in range(skip, last):
        for c in s:
            minute += 1
            x += step[c][0]
            y += step[c][1]
            if abs(x) + abs(y) >= d:
                print(minute)
                return
    print(-1)


main()
