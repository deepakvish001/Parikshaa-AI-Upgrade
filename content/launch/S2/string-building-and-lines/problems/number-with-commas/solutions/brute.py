import sys

# Brute force: Python can already write a number with commas, format(x, ",").
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(format(int(data[1 + k]), ",") for k in range(t)))
