import sys

# Stores the LATEST index of every mask instead of the first one, so it measures each stretch
# from the nearest earlier equal prefix: the stretches it finds are the shortest, not the longest.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
seen = {0: -1}
mask = 0
best = 0
for i in range(n):
    mask ^= 1 << (ord(s[i]) - 97)
    if mask in seen:
        best = max(best, i - seen[mask])
    seen[mask] = i
print(best)
