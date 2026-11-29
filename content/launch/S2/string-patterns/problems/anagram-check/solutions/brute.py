import sys

# Brute force: for each of the 26 letters, count it in a and in b with str.count and compare.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    same = all(a.count(ch) == b.count(ch) for ch in "abcdefghijklmnopqrstuvwxyz")
    out.append("YES" if same else "NO")
print("\n".join(out))
