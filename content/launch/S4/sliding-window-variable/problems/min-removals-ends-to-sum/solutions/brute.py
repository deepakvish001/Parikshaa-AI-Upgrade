import sys

# Plainly correct: try every count a of wagons from the front and b from the back (a + b <= n),
# and keep the smallest a + b whose wagons hold exactly x tonnes.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
best = -1
front = 0
for a in range(n + 1):
    if a > 0:
        front += w[a - 1]
    s = front
    for b in range(n - a + 1):
        if b > 0:
            s += w[n - b]
        if s == x and (best < 0 or a + b < best):
            best = a + b
print(best)
