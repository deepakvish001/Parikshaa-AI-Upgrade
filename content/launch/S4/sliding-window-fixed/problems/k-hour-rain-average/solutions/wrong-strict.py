import sys

# Mistake: checks total > T * k (average strictly above T). The statement says "at least T", so a
# window whose average is exactly T is heavy too, and this misses it.
data = sys.stdin.buffer.read().split()
n, k, t = int(data[0]), int(data[1]), int(data[2])
r = [int(x) for x in data[3:3 + n]]
need = t * k
total = sum(r[:k])
heavy = 1 if total > need else 0
for i in range(k, n):
    total += r[i] - r[i - k]
    if total > need:
        heavy += 1
print(heavy)
