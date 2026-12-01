import sys

# Bug: uses a + b as the signature. Turning a tile keeps a + b, but different tiles can have the
# same sum too: (1, 6) and (3, 4) both give 7 and are counted as a match.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
pairs = 0
for i in range(n):
    key = int(data[1 + 2 * i]) + int(data[2 + 2 * i])
    seen = cnt.get(key, 0)
    pairs += seen
    cnt[key] = seen + 1
print(pairs)
