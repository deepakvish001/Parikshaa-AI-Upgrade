import sys

# Plainly correct: keep every bulb's state and flip each bulb of each switch, one by one.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
bulb = [0] * (n + 1)
pos = 2
for _ in range(m):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    for i in range(l, r + 1):
        bulb[i] = 1 - bulb[i]
print(sum(bulb))
