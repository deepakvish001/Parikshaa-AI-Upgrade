import sys

# Mistake: the count array is big enough, but the output loop is range(100), which stops at 99.
# Every student with full marks, 100, disappears from the list.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = [0] * 101
for x in data[1:1 + n]:
    cnt[int(x)] += 1
out = []
for v in range(100):
    out.extend([v] * cnt[v])
print(" ".join(map(str, out)))
