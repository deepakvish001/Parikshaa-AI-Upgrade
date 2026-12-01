import sys

# Brute force: sort all scores so far after every batter and take the lower middle.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for m in range(1, n + 1):
    s = sorted(a[:m])
    total += s[(m - 1) // 2]
print(total)
