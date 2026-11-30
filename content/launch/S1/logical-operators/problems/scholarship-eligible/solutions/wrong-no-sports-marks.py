import sys

data = sys.stdin.read().split()
m, y, s = int(data[0]), int(data[1]), int(data[2])
if (m >= 85 and y <= 250000) or s == 1:   # forgot that the sports path also needs m >= 60
    print("ELIGIBLE")
else:
    print("NOT ELIGIBLE")
