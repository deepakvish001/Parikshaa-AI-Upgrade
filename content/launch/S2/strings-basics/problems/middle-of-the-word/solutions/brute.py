import sys

# Brute force: keep cutting one character from each end until 1 or 2 characters are left.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    while len(s) > 2:
        s = s[1:len(s) - 1]
    out.append(s)
print("\n".join(out))
