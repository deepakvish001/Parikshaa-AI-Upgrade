import calendar
import sys

# Brute force: let Python's calendar module say which years are leap years, and count them.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    y1, y2 = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(sum(1 for y in range(y1, y2 + 1) if calendar.isleap(y))))
print("\n".join(out))
