import sys

# Wrong: puts all 3 registers together and keeps every id written 2 or more times. An id written
# twice in 1 register (and nowhere else) is kept, though it is in only 1 register.
data = sys.stdin.buffer.read().split()
pos = 0
cnt = {}
for _ in range(3):
    k = int(data[pos])
    pos += 1
    for x in data[pos:pos + k]:
        v = int(x)
        cnt[v] = cnt.get(v, 0) + 1
    pos += k
ans = sorted(v for v in cnt if cnt[v] >= 2)
print(len(ans))
if ans:
    print(" ".join(map(str, ans)))
