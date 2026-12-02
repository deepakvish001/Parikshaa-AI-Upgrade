import sys

# Plainly correct for small n: a search. For each kind (odd, then even), can[j][s] says whether
# j coaches can hold exactly s students, every count of that kind and at least 1. Fill it coach
# by coach, then walk back to recover 1 split. For a big n the table would be too large, so the
# search runs on a smaller n' = n - 2m of the same parity (n' >= 2k + 2 > 200 still decides it, since
# adding 2 to one coach keeps its parity), and the 2m students go to the last coach at the end.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    extra = 0
    if n > 300:
        extra = n - 300 if (n - 300) % 2 == 0 else n - 301
        n -= extra
    found = None
    for start in (1, 2):
        sizes = list(range(start, n + 1, 2))
        can = [[False] * (n + 1) for _ in range(k + 1)]
        can[0][0] = True
        for j in range(1, k + 1):
            for s in range(n + 1):
                can[j][s] = any(s >= v and can[j - 1][s - v] for v in sizes)
        if can[k][n]:
            parts, s = [], n
            for j in range(k, 0, -1):
                for v in sizes:
                    if s >= v and can[j - 1][s - v]:
                        parts.append(v)
                        s -= v
                        break
            found = parts
            break
    if found is None:
        out.append("NO")
    else:
        out.append("YES")
        found[-1] += extra
        out.append(" ".join(map(str, found)))
print("\n".join(out))
