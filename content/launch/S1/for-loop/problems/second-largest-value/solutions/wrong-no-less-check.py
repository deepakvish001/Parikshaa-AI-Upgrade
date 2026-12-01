import sys

data = sys.stdin.read().split()
n = int(data[0])
LOW = -1000000001
first = LOW
second = LOW
for i in range(1, n + 1):
    x = int(data[i])
    if x > first:
        second = first
        first = x
    elif x > second:          # forgets "x < first": a copy of the top reading becomes second
        second = x
print("NONE" if second == LOW else second)
