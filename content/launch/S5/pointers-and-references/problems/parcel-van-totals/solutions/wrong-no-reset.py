import sys

# Wrong: count and total are set to 0 once, before the loop over trains, and never reset.
# The first train is right; every later train also includes all the trains before it.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = [0] + [int(x) for x in data[2:2 + n]]
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
out = []
count = 0
total = 0
for q in range(k):
    cur = int(data[2 + 2 * n + q])
    while cur != 0:
        count += 1
        total += w[cur]
        cur = nxt[cur]
    out.append(f"{count} {total}")
print("\n".join(out))
