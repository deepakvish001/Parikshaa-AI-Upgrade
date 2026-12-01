# No && or || at all: nested ifs set 2 flags, and 2 plain ifs turn the answer on.
import sys

data = sys.stdin.read().split()
m, y, s = int(data[0]), int(data[1]), int(data[2])
merit = False
if m >= 85:
    if y <= 250000:
        merit = True
sports = False
if s == 1:
    if m >= 60:
        sports = True
ans = "NOT ELIGIBLE"
if merit:
    ans = "ELIGIBLE"
if sports:
    ans = "ELIGIBLE"
print(ans)
