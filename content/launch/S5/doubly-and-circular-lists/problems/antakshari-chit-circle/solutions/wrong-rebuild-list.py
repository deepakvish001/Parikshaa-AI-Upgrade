import sys

# Wrong (too slow): after each round it builds a fresh list of the friends still in the
# circle with a comprehension. That is O(r) Python work per round, about n * n / 2 in all.
data = sys.stdin.read().split()
n = int(data[0])
chits = [int(x) for x in data[1:1 + n]]
alive = list(range(1, n + 1))
start = 0
order = []
for k in chits:
    idx = (start + k - 1) % len(alive)
    victim = alive[idx]
    order.append(victim)
    alive = [p for p in alive if p != victim]
    start = idx % len(alive) if alive else 0
print(" ".join(map(str, order)))
