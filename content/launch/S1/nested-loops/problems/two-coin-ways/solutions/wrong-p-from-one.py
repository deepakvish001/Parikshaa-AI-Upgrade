import sys

data = sys.stdin.read().split()
a = int(data[0])
x = int(data[1])
y = int(data[2])
count = 0
p = 1                      # starts at 1: the way with no kulfi at all is never tried
while p * x <= a:
    if (a - p * x) % y == 0:
        count += 1
    p += 1
print(count)
