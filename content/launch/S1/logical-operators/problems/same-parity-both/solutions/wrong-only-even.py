import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
if a % 2 == 0 and b % 2 == 0:     # forgot the "both odd" group
    print("SAME")
else:
    print("DIFFERENT")
