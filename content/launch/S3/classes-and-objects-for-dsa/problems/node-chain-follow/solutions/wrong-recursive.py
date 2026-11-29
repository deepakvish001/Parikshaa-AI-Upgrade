import sys

# Bug: walks the chain with recursion, one call per card. Python stops at about 1000 nested
# calls (RecursionError), and the long tests have chains of 10^5 cards.
data = sys.stdin.buffer.read().split()
n, h = int(data[0]), int(data[1])
value = [0] * (n + 1)
nxt = [0] * (n + 1)
for i in range(1, n + 1):
    value[i], nxt[i] = int(data[2 * i]), int(data[2 * i + 1])
out = []


def walk(cur):
    if cur == 0:
        return
    out.append(value[cur])
    walk(nxt[cur])


walk(h)
sys.stdout.write(" ".join(map(str, out)) + "\n")
