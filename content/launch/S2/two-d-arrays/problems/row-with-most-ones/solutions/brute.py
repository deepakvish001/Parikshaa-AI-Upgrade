import sys

# Brute force: count the ones of every row, keep the first row with the biggest count.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    best, best_count = -1, 0
    for i in range(n):
        ones = sum(int(x) for x in data[pos:pos + m])
        pos += m
        if ones > best_count:
            best, best_count = i + 1, ones
    out.append(str(best))
print("\n".join(out))
