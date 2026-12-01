import sys

# WRONG: takes the courses in deadline order and simply skips a course that does not fit.
# It never gives up an earlier long course to make room for two short ones.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    cs = []
    for _ in range(n):
        cs.append((int(data[pos + 1]), int(data[pos])))
        pos += 2
    cs.sort()
    total = 0
    count = 0
    for e, d in cs:
        if total + d <= e:
            total += d
            count += 1
    out.append(f"{count} {total}")
print("\n".join(out))
