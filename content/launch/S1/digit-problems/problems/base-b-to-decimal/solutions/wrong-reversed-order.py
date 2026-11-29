import sys

data = sys.stdin.read().split()
b = int(data[0])
x = int(data[1])
value = 0
while x > 0:
    d = x % 10                  # digits come out from the RIGHT ...
    value = value * b + d       # ... but this step is meant for digits read from the LEFT: the order flips
    x = x // 10
print(value)
