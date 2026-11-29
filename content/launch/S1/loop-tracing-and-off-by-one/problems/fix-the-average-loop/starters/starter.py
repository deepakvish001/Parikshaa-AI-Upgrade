import sys

data = sys.stdin.read().split()
n = int(data[0])   # the number of students is already read

# this runs, but gives a Wrong Answer: there are 2 bugs, find and fix both
total = 0
for i in range(1, n):
    total = total + int(data[i])
average = total // n
print(f"{average:.2f}")
