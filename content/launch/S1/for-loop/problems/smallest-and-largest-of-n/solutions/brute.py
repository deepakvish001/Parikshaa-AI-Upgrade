# Sorts all the results from smallest to largest, then takes the first and the last one.
# It keeps the whole list and does more work than one pass, but it needs no "so far" values at all.
import sys

data = sys.stdin.read().split()
n = int(data[0])
values = sorted(int(x) for x in data[1:n + 1])
print(values[0], values[-1])
