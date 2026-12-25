import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = [0] * (n + 1)
R = [0] * (n + 1)
free = [(1, 0), (1, 1)]
for v in range(2, n + 1):
    if kind == "left":
        p, s = v - 1, 0
    elif kind == "right":
        p, s = v - 1, 1
    elif kind == "full":
        p, s = v // 2, v % 2
    else:
        k = rng.randrange(len(free))
        free[k], free[-1] = free[-1], free[k]
        p, s = free.pop()
        free += [(v, 0), (v, 1)]
    (L if s == 0 else R)[p] = v
name = [0] + rng.sample(range(1, n + 1), n)
ino, post = [], []
st, v = [], 1
while st or v:
    while v:
        st.append(v)
        v = L[v]
    v = st.pop()
    ino.append(name[v])
    v = R[v]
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
print(*ino)
print(*post)
