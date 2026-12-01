import sys

# Plainly correct, no greedy: best[j] = the most balanced pieces that s[0..j-1] can be cut into
# (None if it cannot be cut at all). Try every last piece s[i..j-1] and check its balance directly.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
best = [None] * (n + 1)
prev = [None] * (n + 1)
best[0] = 0
for j in range(1, n + 1):
    bal = 0
    for i in range(j - 1, -1, -1):
        bal += 1 if s[i] == "L" else -1
        if bal == 0 and best[i] is not None and (best[j] is None or best[i] + 1 > best[j]):
            best[j] = best[i] + 1
            prev[j] = i
sizes = []
j = n
while j > 0:
    sizes.append(j - prev[j])
    j = prev[j]
sizes.reverse()
print(best[n])
print(" ".join(map(str, sizes)))
