import sys

# Bug: takes 1 MB as 10^6 bytes, so every answer is about 4.6% too small.
data = sys.stdin.read().split()
t = int(data[0])
sizes = {"char": 1, "int": 4, "long": 8, "double": 8}
print("\n".join(str(int(data[1 + 2 * q]) * 10 ** 6 // sizes[data[2 + 2 * q]]) for q in range(t)))
