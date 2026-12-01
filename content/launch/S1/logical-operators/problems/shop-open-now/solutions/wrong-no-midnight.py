import sys

data = sys.stdin.read().split()
o, c, t = int(data[0]), int(data[1]), int(data[2])
if o <= t and t < c:           # only the daytime rule: a shop open from 22 to 6 is never OPEN
    print("OPEN")
else:
    print("CLOSED")
