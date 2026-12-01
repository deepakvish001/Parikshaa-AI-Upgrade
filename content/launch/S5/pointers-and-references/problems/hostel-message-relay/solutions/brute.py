import sys

# Brute force: for every query, write down the whole chain from s into a list, then pick item k - 1.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
val = [0] + [int(x) for x in data[2:2 + n]]
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
out = []
pos = 2 + 2 * n
for _ in range(q):
    s, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    chain = []
    cur = s
    while cur != 0:
        chain.append(val[cur])
        cur = nxt[cur]
    out.append(str(chain[k - 1]) if k <= len(chain) else "none")
print("\n".join(out))
