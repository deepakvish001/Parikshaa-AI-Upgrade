import sys

# Brute force: build the reversed word with slicing and compare. Correct, but it makes a copy.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("YES" if w == w[::-1] else "NO" for w in data[1:1 + t]))
