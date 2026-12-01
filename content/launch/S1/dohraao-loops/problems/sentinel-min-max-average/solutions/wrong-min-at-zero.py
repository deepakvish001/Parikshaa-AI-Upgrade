import sys

tokens = iter(sys.stdin.read().split())
total = 0
count = 0
lo = 0                       # starts at 0, not at the first trip: if every trip is a profit, 0 stays the minimum
hi = 0
x = int(next(tokens))
while x != 1000001:
    total += x
    count += 1
    if x < lo: lo = x
    if x > hi: hi = x
    x = int(next(tokens))
print(f"{lo} {hi} {total / count:.2f}")
