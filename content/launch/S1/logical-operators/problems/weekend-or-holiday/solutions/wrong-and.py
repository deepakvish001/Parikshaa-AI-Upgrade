import sys

data = sys.stdin.read().split()
d, h = int(data[0]), int(data[1])
if (d == 6 or d == 7) and h == 1:    # "and" needs a weekend AND a holiday together
    print("OFF")
else:
    print("WORK")
