import sys

# Brute force: start at the issue date and step one day at a time (with month and year roll-over)
# until we reach today or have stepped more than 30 days.
DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def month_len(m, y):
    if m == 2 and ((y % 4 == 0 and y % 100 != 0) or y % 400 == 0):
        return 29
    return DAYS[m]


data = sys.stdin.read().split()
t = int(data[0])
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    d, m, y = int(a[0:2]), int(a[3:5]), int(a[6:10])
    target = (int(b[6:10]), int(b[3:5]), int(b[0:2]))
    steps = 0
    while (y, m, d) != target and steps <= 30:
        d += 1
        if d > month_len(m, y):
            d = 1
            m += 1
            if m > 12:
                m = 1
                y += 1
        steps += 1
    print("VALID" if steps <= 30 else "EXPIRED")
