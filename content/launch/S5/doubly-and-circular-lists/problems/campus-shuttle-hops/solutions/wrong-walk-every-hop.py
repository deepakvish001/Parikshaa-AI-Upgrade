import sys

# Wrong (too slow): follows the shuttle literally, s links per stop and t stops, so one ride
# can take 10^18 steps. The circle repeats every n links, but this code never uses that.
data = sys.stdin.read().split()
n = int(data[0])
code = [0] + [int(x) for x in data[1:1 + n]]
nxt = [0] + [int(x) for x in data[1 + n:1 + 2 * n]]
q = int(data[1 + 2 * n])
pos = 2 + 2 * n
out = []
for _ in range(q):
    a, s, t = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    p = a
    for _ in range(t):
        for _ in range(s):
            p = nxt[p]
    out.append(str(code[p]))
print("\n".join(out))
