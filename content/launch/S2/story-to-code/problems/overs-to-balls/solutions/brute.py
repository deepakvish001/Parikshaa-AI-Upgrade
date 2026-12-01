import sys

# Brute force: keep a scoreboard (overs, balls) and add every ball one at a time,
# turning 6 balls into 1 over as soon as they appear.
data = sys.stdin.read().split()
k = int(data[0])
O, B = 0, 0
for i in range(k):
    o, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    for _ in range(6 * o + b):
        B += 1
        if B == 6:
            O += 1
            B = 0
print(f"{O}.{B}")
