# Sorts the 3 results from small to large and prints the last one.
import sys

data = sys.stdin.read().split()
values = sorted(int(v) for v in data[:3])
print(values[-1])
