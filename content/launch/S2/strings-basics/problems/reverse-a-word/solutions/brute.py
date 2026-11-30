import sys

# Brute force: put every character in front of the answer built so far.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    r = ""
    for ch in s:
        r = ch + r
    out.append(r)
print("\n".join(out))
