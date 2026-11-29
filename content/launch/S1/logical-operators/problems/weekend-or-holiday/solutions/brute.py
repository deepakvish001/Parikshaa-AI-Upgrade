# No logical operators: a nested if asks one question at a time.
import sys

data = sys.stdin.read().split()
d, h = int(data[0]), int(data[1])
if h == 1:
    print("OFF")
else:
    if d >= 6:
        print("OFF")
    else:
        print("WORK")
