import sys

data = sys.stdin.read().split()
p, w = int(data[0]), int(data[1])
if p <= 8 or w <= 680:         # or instead of and: 1 kept limit is wrongly enough
    print("OK")
else:
    print("OVERLOAD")
