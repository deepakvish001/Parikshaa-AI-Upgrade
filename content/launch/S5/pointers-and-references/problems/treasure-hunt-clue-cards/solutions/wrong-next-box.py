import sys

# Wrong: moves to the next box in memory (cur + 1) instead of following the arrow nxt[cur].
# It prints the cards s, s + 1, ..., n, which is right only when the chain happens to be in that order.
data = sys.stdin.read().split()
n, s = int(data[0]), int(data[1])
val = [0] + [int(x) for x in data[2:2 + n]]
out = []
cur = s
while cur <= n:
    out.append(str(val[cur]))
    cur = cur + 1
print(" ".join(out))
