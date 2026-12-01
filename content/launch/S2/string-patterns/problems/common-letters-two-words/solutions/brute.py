import sys

# Brute force: for every letter from a to z, search both words for it with "in".
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    r = "".join(ch for ch in "abcdefghijklmnopqrstuvwxyz" if ch in a and ch in b)
    out.append(r if r else "NONE")
print("\n".join(out))
