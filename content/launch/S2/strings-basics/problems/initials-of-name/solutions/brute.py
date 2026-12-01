import sys

# Brute force: let split() cut the line into words (it skips any run of spaces), then take each first letter.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for k in range(t):
    words = lines[1 + k].split()
    out.append(".".join(w[0].upper() for w in words))
print("\n".join(out))
