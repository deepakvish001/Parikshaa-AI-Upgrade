import sys

# Brute force: for every value, check its last digit (0, 2, 4, 6 or 8) as text.
data = sys.stdin.read().split()
n = int(data[0])
picked = [t for t in data[1:1 + n] if t[-1] in "02468"]
print(len(picked))
print(" ".join(picked))
