import sys

# Plainly correct, by a different idea: k children can be fed exactly when the k least hungry
# children, matched in order with the k largest laddoos, all get a laddoo that is big enough.
# Try every k from the largest possible down.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
h = sorted(int(t) for t in data[2:2 + n])
s = sorted(int(t) for t in data[2 + n:2 + n + m])
best = 0
for k in range(min(n, m), 0, -1):
    kids = h[:k]
    big = s[m - k:]
    if all(big[i] >= kids[i] for i in range(k)):
        best = k
        break
print(best)
