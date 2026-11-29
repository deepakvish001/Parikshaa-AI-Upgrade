import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
if a + b > c:          # checks only one pair: c is not always the longest side
    print("YES")
else:
    print("NO")
