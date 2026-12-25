import sys
d = sys.stdin.read().split()
k, w = int(d[0]), d[1]
for length in range(1, len(w) + 1):
    part = w[:length]
    a, b = part.count("A"), part.count("B")
    if max(a, b) >= k and abs(a - b) >= 2:
        break
print(a, b)
