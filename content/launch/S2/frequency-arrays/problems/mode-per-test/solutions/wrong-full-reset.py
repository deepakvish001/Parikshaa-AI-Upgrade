import sys

MAXV = 100000
cnt = [0] * (MAXV + 1)


# Wrong (too slow): clears all 100001 boxes after every day. The answers are right, but with
# 10^4 days that is about 10^9 steps of Python.
def mode_of(a):
    for x in a:
        cnt[x] += 1
    best = a[0]
    best_count = cnt[a[0]]
    for x in a:
        if cnt[x] > best_count or (cnt[x] == best_count and x < best):
            best = x
            best_count = cnt[x]
    for v in range(MAXV + 1):
        cnt[v] = 0
    return best


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(mode_of(a)))
print("\n".join(out))
