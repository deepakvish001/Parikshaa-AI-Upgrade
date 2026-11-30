import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
if (b < a and a < c) or (c < a and a < b):
    print(a)
else:
    print(b)                   # assumes b whenever a is not the middle, and never thinks of c
