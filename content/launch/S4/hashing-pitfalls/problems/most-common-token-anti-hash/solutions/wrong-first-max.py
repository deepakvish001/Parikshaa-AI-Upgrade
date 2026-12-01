import sys

data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
for x in data[1:1 + n]:
    v = int(x)
    cnt[v] = cnt.get(v, 0) + 1
# max() returns the first key with the top count in insertion order,
# which is the tag read first, not the smallest tag.
best = max(cnt, key=cnt.get)
print(best, cnt[best])
