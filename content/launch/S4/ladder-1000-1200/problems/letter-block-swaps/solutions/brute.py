import sys
from collections import deque

# Plainly correct for tiny boards: search every board that the 2 moves can reach from s, and see
# whether t is one of them. Only used on tests with short words and few letters.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for case in range(q):
    s, t = data[1 + 2 * case], data[2 + 2 * case]
    if len(s) != len(t):
        out.append("NO")
        continue
    seen = {s}
    todo = deque([s])
    found = s == t
    while todo and not found:
        b = todo.popleft()
        nxt = []
        n = len(b)
        for i in range(n):
            for j in range(i + 1, n):
                l = list(b)
                l[i], l[j] = l[j], l[i]
                nxt.append("".join(l))
        letters = sorted(set(b))
        for x in range(len(letters)):
            for y in range(x + 1, len(letters)):
                p, r = letters[x], letters[y]
                nxt.append("".join(r if ch == p else p if ch == r else ch for ch in b))
        for w in nxt:
            if w not in seen:
                seen.add(w)
                if w == t:
                    found = True
                todo.append(w)
    out.append("YES" if found else "NO")
print("\n".join(out))
