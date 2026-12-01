import sys

data = sys.stdin.read().split()
n = int(data[0])   # n is already read

# this runs, but gives a Wrong Answer: the loop has an off-by-one bug. Find it and fix it.
total = 0
for i in range(1, n):
    total += i
print(total)
