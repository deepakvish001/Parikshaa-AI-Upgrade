import sys

# Wrong: treats every February as 28 days and every year as 365 days, so a gap across 29 February is one day short.
DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def day_number(d, m, y):
    total = (y - 2000) * 365
    for month in range(1, m):
        total += DAYS[month]
    return total + d


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    gap = day_number(int(b[0:2]), int(b[3:5]), int(b[6:10])) - day_number(int(a[0:2]), int(a[3:5]), int(a[6:10]))
    out.append("VALID" if gap <= 30 else "EXPIRED")
print("\n".join(out))
