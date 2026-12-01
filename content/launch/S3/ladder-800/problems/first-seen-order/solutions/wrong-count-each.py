import sys

# WRONG (too slow): the order is right, but each member's cans are counted with
# a.count(x), a full scan of the list for every different member: O(n * k).
# With 10^5 different members that is 10^10 comparisons.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    seen = set()
    order = []
    for x in a:
        if x not in seen:
            seen.add(x)
            order.append(x)
    out.append(str(len(order)))
    out.append(" ".join(x.decode() for x in order))
    out.append(" ".join(str(a.count(x)) for x in order))
sys.stdout.write("\n".join(out) + "\n")
