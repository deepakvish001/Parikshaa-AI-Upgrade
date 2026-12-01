import sys

# Plainly correct: Python integers never overflow.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(2 ** int(data[1 + i])) for i in range(t)))
