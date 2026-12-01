import sys

# Brute force: first find the highest temperature with one walk, then walk again
# from day 1 and print the first day that has it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
top = a[0]
for x in a:
    if x > top:
        top = x
day = 1
while a[day - 1] != top:
    day += 1
print(day)
