# Uses if/else with 2 separate prints, and builds the half fare as "half down, plus 1 if f is odd".
import sys

data = sys.stdin.read().split()
age, f = int(data[0]), int(data[1])
if age < 12:
    half = f // 2 + f % 2
    print(half)
else:
    print(f)
