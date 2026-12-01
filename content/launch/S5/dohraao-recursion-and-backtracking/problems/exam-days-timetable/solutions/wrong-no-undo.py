import sys

# Wrong: it picks the most constrained paper and gives it its first possible day, and never goes
# back. When a paper with two possible days needs the second one, the timetable breaks later:
# some paper is left with no day (printed as 0) or the plan is wrong.
data = sys.stdin.buffer.read().split()
n, k, m = int(data[0]), int(data[1]), int(data[2])
pos = 3
options = []
for _ in range(n):
    c = int(data[pos])
    mask = 0
    for d in data[pos + 1:pos + 1 + c]:
        mask |= 1 << (int(d) - 1)
    options.append(mask)
    pos += 1 + c
adj = [[] for _ in range(n)]
for _ in range(m):
    u, v = int(data[pos]) - 1, int(data[pos + 1]) - 1
    pos += 2
    adj[u].append(v)
    adj[v].append(u)
day = [0] * n
for _ in range(n):
    v = min((u for u in range(n) if day[u] == 0), key=lambda u: bin(options[u]).count("1"))
    if options[v] == 0:
        break
    d = (options[v] & -options[v]).bit_length()
    day[v] = d
    for u in adj[v]:
        if day[u] == 0:
            options[u] &= ~(1 << (d - 1))
print(" ".join(map(str, day)))
