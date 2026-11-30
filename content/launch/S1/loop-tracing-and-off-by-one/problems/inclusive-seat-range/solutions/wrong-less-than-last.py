import sys

data = sys.stdin.read().split()
f = int(data[0])
l = int(data[1])
count = 0
total = 0
# range(f, l) stops before l: the last seat is never visited, so the count and the sum both miss it
for i in range(f, l):
    count += 1
    total += i
print(count, total)
