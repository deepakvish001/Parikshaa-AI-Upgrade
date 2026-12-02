import sys

# Mistake: only checks k <= n. When k is smaller than the number of set bits of n (for
# example n = 3, k = 1), no split can lower the count, but it still prints YES with the
# binary form, which has the wrong number of packets.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    if k > n:
        out.append("NO")
        continue
    cnt = [(n >> j) & 1 for j in range(31)]
    need = k - sum(cnt)
    for j in range(30, 0, -1):
        if need <= 0:
            break
        x = min(cnt[j], need)
        cnt[j] -= x
        cnt[j - 1] += 2 * x
        need -= x
    sizes = [j for j in range(31) if cnt[j] > 0]
    out.append("YES")
    out.append(str(len(sizes)))
    out.extend(f"{1 << j} {cnt[j]}" for j in sizes)
print("\n".join(out))
