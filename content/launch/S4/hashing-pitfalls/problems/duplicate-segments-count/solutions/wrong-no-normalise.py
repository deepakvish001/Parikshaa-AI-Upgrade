import sys

data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
pairs = 0
pos = 1
for _ in range(n):
    # BUG: the endpoints are used in the order they are written, so a segment and its reverse
    # get different keys and are never counted as a pair.
    key = (int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3]))
    pos += 4
    c = cnt.get(key, 0)
    pairs += c
    cnt[key] = c + 1
print(pairs)
