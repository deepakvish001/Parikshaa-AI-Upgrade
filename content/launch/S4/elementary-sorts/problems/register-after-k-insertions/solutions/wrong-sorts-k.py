import sys

# Mistake: "k steps, so the first k sheets are sorted". But step 1 already handles 2 sheets,
# so after k steps the first k + 1 are sorted. This sorts 1 sheet too few.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
a[:k] = sorted(a[:k])
print(" ".join(map(str, a)))
