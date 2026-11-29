import sys

# Simplest check: Python's own bin() gives "0b..." for any integer; drop the "0b".
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(bin(int(x))[2:] for x in data[1:1 + t]))
