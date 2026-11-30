import sys

# Plainly correct: try every stretch l..r with a running sum and keep the smallest total.
data = sys.stdin.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
worst = None
for l in range(n):
    total = 0
    for r in range(l, n):
        total += v[r]
        if worst is None or total < worst:
            worst = total
print(worst)
