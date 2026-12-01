import sys

# Bug: c // s rounds down, so a part of a second is dropped (2.5 seconds prints 2, 0.3 seconds prints 0).
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(int(data[1 + 2 * i]) // int(data[2 + 2 * i])) for i in range(t)))
