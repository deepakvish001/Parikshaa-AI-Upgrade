# Keeps the 7 names in a list and looks the day up by its place: day 1 is at index 0.
# A number outside 1..7 has no place in the list, so it is INVALID.
import sys

data = sys.stdin.read().split()
d = int(data[0])
names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
if 1 <= d and d <= 7:
    print(names[d - 1])
else:
    print("INVALID")
