import sys

# Mistake: counts the blue planks of each window instead of the white ones. A blue plank needs
# no paint; only a white plank costs a repaint.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
s = data[2].decode()
b = s[:k].count("B")
best = b
for i in range(k, n):
    b += (s[i] == "B") - (s[i - k] == "B")
    best = min(best, b)
print(best)
