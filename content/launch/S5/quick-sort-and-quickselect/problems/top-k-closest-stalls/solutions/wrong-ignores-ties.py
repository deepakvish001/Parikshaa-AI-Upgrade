import sys

# Wrong: sorts by distance only. Python's sort is stable, so two stalls at the same distance
# (one on each side of home) stay in input order instead of "smaller position first". That
# changes the printed order, and at the k-th place it can even pick the wrong stall.
data = sys.stdin.buffer.read().split()
n, h, k = int(data[0]), int(data[1]), int(data[2])
pos = [int(x) for x in data[3:3 + n]]
best = sorted(pos, key=lambda p: abs(p - h))[:k]
sys.stdout.write(" ".join(map(str, best)) + "\n")
