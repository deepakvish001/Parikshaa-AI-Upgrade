import sys

# Brute force: walk every list once with a counter and remember the marks at the three
# wanted roll positions (1, n and (n + 1) // 2, counted from 1).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    marks = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    middle_roll = (n + 1) // 2
    first = last = middle = None
    roll = 1
    for m in marks:
        if roll == 1:
            first = m
        if roll == n:
            last = m
        if roll == middle_roll:
            middle = m
        roll += 1
    out.append(f"{first} {last} {middle}")
print("\n".join(out))
