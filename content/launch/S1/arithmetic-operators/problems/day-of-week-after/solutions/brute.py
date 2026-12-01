# Full weeks change nothing, so skip them; then walk the leftover days one by one on a 7-day wheel.
import sys

data = sys.stdin.read().split()
d, n = int(data[0]), int(data[1])
weeks = n // 7
left = n - weeks * 7
day = d
for _ in range(left):
    day += 1
    if day == 7:
        day = 0
print(day)
