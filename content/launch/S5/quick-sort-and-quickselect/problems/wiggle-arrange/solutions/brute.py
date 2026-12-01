import sys
from collections import Counter

sys.setrecursionlimit(10000)

# Brute force: try every line (backtracking over the distinct weights) to decide if any wave exists.
# Only for small n. If one exists, print the shop rule's line, built from sorted().


def any_wave(cnt, prev, pos, left):
    if left == 0:
        return True
    for v in list(cnt):
        if cnt[v] == 0:
            continue
        if pos > 0 and not (prev < v if pos % 2 == 1 else prev > v):
            continue
        cnt[v] -= 1
        found = any_wave(cnt, v, pos + 1, left - 1)
        cnt[v] += 1
        if found:
            return True
    return False


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    if not any_wave(Counter(a), None, 0, n):
        out.append("-1")
        continue
    s = sorted(a)
    m = (n + 1) // 2
    b = []
    for i in range(n):
        b.append(s[m - 1 - i // 2] if i % 2 == 0 else s[n - 1 - i // 2])
    out.append(" ".join(map(str, b)))
print("\n".join(out))
