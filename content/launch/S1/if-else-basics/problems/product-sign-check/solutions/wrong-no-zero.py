import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
p = a * b
if p > 0:
    print("POSITIVE")
else:
    print("NEGATIVE")      # a product of 0 also lands here
