import sys

# Brute force: for every day, walk back to day 1 one step at a time and add up the change
# from each day to the next. The total change from day 1 is the gap.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
gaps = []
for day in range(n):
    total = 0
    k = day
    while k > 0:
        total += a[k] - a[k - 1]
        k -= 1
    gaps.append(str(total))
print(" ".join(gaps))
