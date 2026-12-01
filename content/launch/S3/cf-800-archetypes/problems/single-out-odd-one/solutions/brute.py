import sys

# Plainly correct: for every position, count how many weights equal its weight.
# The odd ladoo is the only 1 whose weight appears exactly once.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    for i in range(n):
        if sum(1 for x in a if x == a[i]) == 1:
            lines.append(str(i + 1))
            break
print("\n".join(lines))
