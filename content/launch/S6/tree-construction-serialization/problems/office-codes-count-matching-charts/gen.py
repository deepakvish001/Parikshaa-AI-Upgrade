import random
import sys

# Args: seed n codes broken. broken: 0 honest lists of a random chart, 1 list two shuffled,
# 2 equal codes but the last in both, 3 two codes in turns, 4 last code of list two differs.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, codes, broken = A[1], A[2], A[3]
L = [0] * (n + 1)
R = [0] * (n + 1)
free = [(1, 0), (1, 1)]
for v in range(2, n + 1):
    k = rng.randrange(len(free))
    free[k], free[-1] = free[-1], free[k]
    p, s = free.pop()
    free += [(v, 0), (v, 1)]
    (L if s == 0 else R)[p] = v
code = [0] + [rng.randint(1, min(codes, n)) for _ in range(n)]
pre, ino = [], []
st = [1]
while st:
    v = st.pop()
    pre.append(code[v])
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
    ino.append(code[v])
    v = R[v]
if broken == 1:
    rng.shuffle(ino)
if broken == 2:  # one path to the right, one code except at its end
    pre = ino = [1] * (n - 1) + [2]
elif broken == 3:  # two codes in turns, read the same in both lists
    pre = ino = [1 + i % 2 for i in range(n)]
elif broken == 4:  # equal codes but the last one of list two: no chart
    pre, ino = [1] * n, [1] * (n - 1) + [2]
print(n)
print(*pre)
print(*ino)
