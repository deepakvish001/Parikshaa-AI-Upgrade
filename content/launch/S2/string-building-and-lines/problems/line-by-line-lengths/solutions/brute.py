import sys

# Brute force: find the longest length first, then walk again and take the first line of that length.
data = sys.stdin.read().split("\n")
n = int(data[0])
lines = [data[1 + k] if 1 + k < len(data) else "" for k in range(n)]
top = max(len(s) for s in lines)
first = next(s for s in lines if len(s) == top)
print("\n".join([str(len(s)) for s in lines] + [first]))
