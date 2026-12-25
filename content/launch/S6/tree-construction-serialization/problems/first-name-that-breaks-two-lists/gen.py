import random
import sys

# Args: seed n kind breaks. kind: random, left, right, zig; breaks is the number of swaps.
# kind shut: right path, one name moved to the end; breaks is its place in percent.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, breaks = A[1], A[2], A[3]
L = [0] * (n + 1)
R = [0] * (n + 1)
free = [(1, 0), (1, 1)]
for v in range(2, n + 1):
    if kind == "zig":
        p, s = v - 1, v % 2
    elif kind == "left":
        p, s = v - 1, 0
    elif kind in ("right", "shut"):
        p, s = v - 1, 1
    else:
        k = rng.randrange(len(free))
        free[k], free[-1] = free[-1], free[k]
        p, s = free.pop()
        free += [(v, 0), (v, 1)]
    (L if s == 0 else R)[p] = v
name = [0] + rng.sample(range(1, n + 1), n)
pre, ino = [], []
st = [1]
while st:
    v = st.pop()
    pre.append(name[v])
    if R[v]:
        st.append(R[v])
    if L[v]:
        st.append(L[v])
st, v = [], 1
while st or v:
    while v:
        st.append(v)
        v = L[v]
    v = st.pop()
    ino.append(name[v])
    v = R[v]
if kind == "shut":
    # one path to the right, with the name at breaks percent of it moved to the end
    pre.append(pre.pop(n * breaks // 100))
    breaks = 0
for _ in range(breaks if n > 1 else 0):
    i = rng.randrange(n - 1)
    j = rng.randrange(i + 1, min(n, i + 4))
    pre[i], pre[j] = pre[j], pre[i]
print(n)
print(*pre)
print(*ino)
