import sys

# Brute force: sort a copy of each list; the first number is the smallest, the last is the biggest.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    days = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    out.append(f"{days[0]} {days[-1]}")
print("\n".join(out))
