import sys

# Brute force: write the number as text and compare it with the same text read backwards.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = str(int(data[k]))
    out.append("YES" if s == s[::-1] else "NO")
print("\n".join(out))
