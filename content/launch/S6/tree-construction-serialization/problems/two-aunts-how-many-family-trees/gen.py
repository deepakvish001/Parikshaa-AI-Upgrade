# Args: seed n kind. kind: random, full (complete tree), left or right (one chain), zig (chain with random sides),
# comb (long spine, every spine person has two children), mixed (spine with one or two children).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = [0] * (n + 1)
R = [0] * (n + 1)
free = [(1, 0), (1, 1)]
spine = 1
for v in range(2, n + 1):
    if kind == "left":
        p, s = v - 1, 0
    elif kind == "right":
        p, s = v - 1, 1
    elif kind == "full":
        p, s = v // 2, v % 2
    elif kind == "zig":
        p, s = v - 1, rng.randrange(2)
    elif kind == "comb":
        p = max(1, v - 2 - v % 2)
        s = 1 - v % 2
    elif kind == "mixed":
        p = spine
        if rng.randrange(2) and not L[spine]:
            s = 0
        else:
            s, spine = 1, v
    else:
        k = rng.randrange(len(free))
        free[k], free[-1] = free[-1], free[k]
        p, s = free.pop()
        free += [(v, 0), (v, 1)]
    (L if s == 0 else R)[p] = v
if kind == "right":
    name = [0] + list(range(1, n + 1))
else:
    name = [0] + rng.sample(range(1, n + 1), n)
pre, post = [], []
st = [1]
while st:
    v = st.pop()
    pre.append(name[v])
    if R[v]:
        st.append(R[v])
    if L[v]:
        st.append(L[v])
st = [1]
while st:
    v = st.pop()
    post.append(name[v])
    if L[v]:
        st.append(L[v])
    if R[v]:
        st.append(R[v])
post.reverse()
print(n)
print(*pre)
print(*post)
