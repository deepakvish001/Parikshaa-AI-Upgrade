import sys

# Brute force: no functions and no global. For each day, build the list of speeds
# above the limit and print its length.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, limit = int(data[pos]), int(data[pos + 1])
    speeds = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    out.append(str(len([s for s in speeds if s > limit])))
print("\n".join(out))
