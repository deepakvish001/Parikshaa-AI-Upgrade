import sys

# WRONG: sorts the requests but never removes repeats, so a level asked for twice in a
# batch is printed as 2 stops.
data = sys.stdin.buffer.read().split()
pos, b = int(data[0]), int(data[1])
direction = 1
dist = 0
stops = []
p = 2
for _ in range(b):
    k = int(data[p])
    levels = sorted(int(v) for v in data[p + 1:p + 1 + k])
    p += 1 + k
    here = [v for v in levels if v == pos]
    above = [v for v in levels if v > pos]
    below = [v for v in levels if v < pos][::-1]
    order = here + (above + below if direction == 1 else below + above)
    for v in order:
        if (v - pos) * direction < 0:
            direction = -direction
        dist += abs(v - pos)
        pos = v
        stops.append(v)
sys.stdout.write(str(dist) + "\n" + " ".join(map(str, stops)) + "\n")
