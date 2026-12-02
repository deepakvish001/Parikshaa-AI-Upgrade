import sys

# Mistake: removes the songs up to and including the first song that is played again later,
# as if that were the only clash. In 1 2 1 2 it removes only the first 1, but the 2s still clash.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    last = {}
    for i, x in enumerate(a):
        last[x] = i
    cut = 0
    for i, x in enumerate(a):
        if last[x] != i:
            cut = i + 1
            break
    out.append(str(cut))
print("\n".join(out))
