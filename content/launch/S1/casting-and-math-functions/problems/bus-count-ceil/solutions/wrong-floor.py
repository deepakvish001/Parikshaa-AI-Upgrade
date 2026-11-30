import sys

data = sys.stdin.read().split()
s, b = int(data[0]), int(data[1])
print(s // b)     # counts only the full buses and leaves the extra students behind
