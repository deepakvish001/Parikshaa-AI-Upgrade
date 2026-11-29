# Two separate passes with Python's own tools: max() finds the biggest value,
# then list.index() finds where it first appears (index 0 is day 1).
import sys

data = sys.stdin.read().split()
n = int(data[0])
values = [int(v) for v in data[1:1 + n]]
best = max(values)
print(best, values.index(best) + 1)
