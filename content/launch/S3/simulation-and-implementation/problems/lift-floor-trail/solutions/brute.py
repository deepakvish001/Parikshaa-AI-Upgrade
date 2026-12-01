import sys

# Plainly correct and slow: inside a batch, repeat "if the lift's level is requested, stop;
# else move to the nearest requested level in the current direction; if there is none, turn".
data = sys.stdin.read().split()
pos, b = int(data[0]), int(data[1])
p = 2
direction = 1
dist = 0
stops = []
for _ in range(b):
    k = int(data[p])
    pending = set(int(v) for v in data[p + 1:p + 1 + k])
    p += 1 + k
    while pending:
        if pos in pending:
            pending.discard(pos)
            stops.append(pos)
            continue
        ahead = [v for v in pending if (v - pos) * direction > 0]
        if not ahead:
            direction = -direction
            continue
        v = min(ahead, key=lambda v: abs(v - pos))
        dist += abs(v - pos)
        pos = v
        pending.discard(v)
        stops.append(v)
print(dist)
print(" ".join(map(str, stops)))
