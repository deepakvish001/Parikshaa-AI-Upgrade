import sys

# Plainly correct: a 1-to-1 letter rule turns s into t exactly when, for every 2 positions i and j,
# s[i] == s[j] holds if and only if t[i] == t[j]. Check all pairs of positions: O(L^2).
data = sys.stdin.read().split()
q = int(data[0])
out = []
for j in range(q):
    s, t = data[1 + 2 * j], data[2 + 2 * j]
    ok = all((s[x] == s[y]) == (t[x] == t[y]) for x in range(len(s)) for y in range(x + 1, len(s)))
    out.append("YES" if ok else "NO")
print("\n".join(out))
