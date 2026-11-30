import sys

# Brute force: for person i, look back at EVERY earlier person. The counter is busy
# until the latest finish among them, so person i starts at the later of that and
# their own arrival. O(n^2), but close to how we reason about the queue by hand.
data = sys.stdin.read().split()
n, s = int(data[0]), int(data[1])
arrive = [int(x) for x in data[2:2 + n]]
finish = []
best = 0
for i in range(n):
    busy_until = 0
    for j in range(i):
        if finish[j] > busy_until:
            busy_until = finish[j]
    start = arrive[i] if arrive[i] > busy_until else busy_until
    finish.append(start + s)
    if start - arrive[i] > best:
        best = start - arrive[i]
print(" ".join(map(str, finish)))
print(best)
