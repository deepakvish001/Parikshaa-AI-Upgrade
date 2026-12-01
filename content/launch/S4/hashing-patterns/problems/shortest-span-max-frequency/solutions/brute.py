import sys

# Plainly correct: the top count of the whole day first, then for every start l grow the span
# to the right, keeping the counts and their largest value, and stop at the first r where the
# span reaches the top count. Keep the shortest span; a later start replaces it only when shorter.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
whole = {}
for x in a:
    whole[x] = whole.get(x, 0) + 1
top = max(whole.values())
best_len, best_start = None, None
for l in range(n):
    c = {}
    high = 0
    for r in range(l, n):
        c[a[r]] = c.get(a[r], 0) + 1
        high = max(high, c[a[r]])
        if high == top:
            if best_len is None or r - l + 1 < best_len:
                best_len, best_start = r - l + 1, l + 1
            break
print(best_len, best_start)
