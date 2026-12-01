# Keeps only the different readings, sorts them from big to small and takes the 2nd one.
import sys

data = sys.stdin.read().split()
n = int(data[0])
values = sorted(set(int(v) for v in data[1:n + 1]), reverse=True)
print(values[1] if len(values) >= 2 else "NONE")
