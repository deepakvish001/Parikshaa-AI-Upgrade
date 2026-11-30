import sys

# Wrong: mixes up "last index" and "length": prints len(s) - 1 as the length.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[1 + k]
    n = len(s) - 1
    out.append(s[0] + " " + s[n] + " " + str(n))
print("\n".join(out))
