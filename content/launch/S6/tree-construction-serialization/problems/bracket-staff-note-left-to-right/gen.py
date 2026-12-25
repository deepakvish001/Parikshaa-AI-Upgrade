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
out = []
st = [1]
while st:
    v = st.pop()
    if isinstance(v, str):
        out.append(v)
        continue
    out.append(str(rng.randint(0, 9999)))
    if R[v]:
        st += [")", R[v], "("]
        if L[v]:
            st += [")", L[v], "("]
        else:
            st.append("()")
    elif L[v]:
        st += [")", L[v], "("]
print("".join(out))
