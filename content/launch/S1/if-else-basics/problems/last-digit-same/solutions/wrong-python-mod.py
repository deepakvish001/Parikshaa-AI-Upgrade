import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
if a % 10 == b % 10:       # in Python, -472 % 10 is 8, which is not the last digit 2
    print("SAME")
else:
    print("DIFFERENT")
