import sys

# Plainly correct: for each asked price, look at every tray.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    out.append("YES" if x in a else "NO")
print("\n".join(out))
