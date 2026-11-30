# Looks at every day of the year, 1 to 365, and asks one question: is this day inside the leave?
# A day is inside when it is between d1 and d2 (no wrap), or when it is on or after d1 or on or
# before d2 (wrap past New Year). Slower in idea (always 365 checks) but very literal.
import sys

data = sys.stdin.read().split()
d1 = int(data[0])
d2 = int(data[1])
count = 0
day = 1
while day <= 365:
    if d2 >= d1:
        inside = d1 <= day <= d2
    else:
        inside = day >= d1 or day <= d2
    if inside:
        count = count + 1
    day = day + 1
print(count)
