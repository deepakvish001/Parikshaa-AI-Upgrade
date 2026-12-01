import sys

# Plainly correct: count every value against every other one.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1 : 1 + n]]
best, best_count = None, 0
for v in a:
    c = 0
    for w in a:
        if w == v:
            c += 1
    if c > best_count or (c == best_count and v < best):
        best, best_count = v, c
print(best, best_count)
