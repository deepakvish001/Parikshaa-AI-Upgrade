import sys

# Wrong: checks for null one step ahead (nxt[cur] == 0) and stops on the last person,
# so when the chain is too short it prints the last person's room instead of "none".
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
val = [0] + [int(x) for x in data[2:2 + n]]
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
out = []
pos = 2 + 2 * n
for _ in range(q):
    s, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    cur = s
    for _ in range(k - 1):
        if nxt[cur] == 0:
            break
        cur = nxt[cur]
    out.append(str(val[cur]))
print("\n".join(out))
