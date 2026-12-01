import sys

# Brute force: add d to the daily bill once for every day with data, then compare the two bills.
data = sys.stdin.read().split()
d, m = int(data[0]), int(data[1])
daily = 0
for x in data[2:32]:
    if x == "1":
        daily += d
if daily < m:
    print(daily, "DAILY")
elif daily > m:
    print(m, "MONTHLY")
else:
    print(m, "SAME")
