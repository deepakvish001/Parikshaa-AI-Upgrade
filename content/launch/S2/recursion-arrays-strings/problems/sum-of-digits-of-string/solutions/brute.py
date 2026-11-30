import sys

# Simplest check: a loop over the characters, each turned into its digit.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(sum(int(c) for c in s)) for s in data[1:1 + t]))
