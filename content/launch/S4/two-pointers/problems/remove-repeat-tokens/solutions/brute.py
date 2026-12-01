import sys

# Plainly correct: build a new list, adding a number only if it differs from the last one added.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
kept = []
for v in a:
    if not kept or kept[-1] != v:
        kept.append(v)
print(len(kept))
print(" ".join(map(str, kept)))
