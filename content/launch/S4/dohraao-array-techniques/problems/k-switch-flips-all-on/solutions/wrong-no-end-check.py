import sys

# Bug: when an off lamp is too close to the end for a full press, it still "presses"
# (only the lamps that exist) and counts it, so it never prints -1.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
lamp = [int(ch) for ch in data[2].decode()]
stop = [0] * (n + k + 1)
cur = 0
presses = 0
for i in range(n):
    cur ^= stop[i]
    if lamp[i] ^ cur == 0:
        presses += 1
        cur ^= 1
        stop[i + k] ^= 1
print(presses)
