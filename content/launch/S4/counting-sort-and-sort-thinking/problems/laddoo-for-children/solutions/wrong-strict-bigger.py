import sys

# Bug: gives a laddoo only when it is strictly bigger than the hunger (s > h). A laddoo of exactly
# the child's hunger level is enough, so equal sizes are wasted.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
h = sorted(int(t) for t in data[2:2 + n])
s = sorted(int(t) for t in data[2 + n:2 + n + m])
fed = 0
for j in range(m):
    if fed < n and s[j] > h[fed]:
        fed += 1
print(fed)
