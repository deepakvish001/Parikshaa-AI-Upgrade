import sys

# Mistake: splits from the small sizes upward. Halves made at level j land on level j - 1,
# which the loop has already passed, so they are never split again. For n = 4 and k = 4 it
# ends with 2 + 2 and prints NO, but 1 + 1 + 1 + 1 works.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    cnt = [(n >> j) & 1 for j in range(31)]
    need = k - sum(cnt)
    if need < 0:
        out.append("NO")
        continue
    for j in range(1, 31):
        x = min(cnt[j], need)
        cnt[j] -= x
        cnt[j - 1] += 2 * x
        need -= x
    if need > 0:
        out.append("NO")
        continue
    sizes = [j for j in range(31) if cnt[j] > 0]
    out.append("YES")
    out.append(str(len(sizes)))
    out.extend(f"{1 << j} {cnt[j]}" for j in sizes)
print("\n".join(out))
