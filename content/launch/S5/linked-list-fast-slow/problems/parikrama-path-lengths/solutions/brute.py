import sys

# Brute force: remember the step at which each board was first reached.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    first = [-1] * (n + 1)
    step = 0
    cur = s
    while cur != 0 and first[cur] == -1:
        first[cur] = step
        step += 1
        cur = nxt[cur]
    if cur == 0:
        out.append(f"{step} 0")
    else:
        # cur was first reached at step first[cur] (that is mu) and again now, at step `step`.
        out.append(f"{first[cur]} {step - first[cur]}")
print("\n".join(out))
