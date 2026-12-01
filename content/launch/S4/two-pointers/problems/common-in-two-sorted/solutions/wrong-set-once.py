import sys

# Mistake: set intersection. It finds the roll numbers on both sheets, but lists each one only
# once, so a student with 2 confirmed laps gets 1.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = set(int(x) for x in data[2:2 + n])
b = set(int(x) for x in data[2 + n:2 + n + m])
common = sorted(a & b)
print(" ".join(map(str, [len(common)] + common)))
