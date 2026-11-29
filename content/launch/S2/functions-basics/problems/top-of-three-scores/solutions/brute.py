import sys

# Brute force: sort the three scores and take the last one.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    scores = sorted(int(x) for x in data[1 + 3 * k: 4 + 3 * k])
    out.append(str(scores[-1]))
print("\n".join(out))
