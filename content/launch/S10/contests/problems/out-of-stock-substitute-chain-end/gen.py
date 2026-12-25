import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n = A[1], A[2]
s = [0] * (n + 1)
stock = ["0"] * (n + 1)
if kind == "random":
    for i in range(1, n + 1):
        s[i] = rng.randint(1, n)
        stock[i] = "1" if rng.random() < A[3] / 100 else "0"
elif kind == "perm":
    p = perm(n)
    for i in range(1, n + 1):
        s[i] = p[i - 1]
        stock[i] = "1" if rng.random() < A[3] / 100 else "0"
elif kind in ("ring", "ringone", "rho", "longloop", "chain", "chainstock", "back", "midstock"):
    for i in range(1, n):
        s[i] = i + 1
    if kind in ("ring", "ringone"):
        s[n] = 1
    elif kind == "rho":
        s[n] = max(1, n - A[3] + 1)
    elif kind == "longloop":
        s[n] = min(n, A[3])
    else:
        s[n] = n
    if kind == "ringone":
        stock[rng.randint(1, n)] = "1"
    if kind == "chainstock":
        stock[n] = "1"
    if kind == "back":
        for i in range(2, n + 1):
            s[i] = i - 1
        s[1] = 1
    if kind == "midstock":
        for i in range(1, n + 1, max(1, A[3])):
            stock[i] = "1"
elif kind == "small":
    base = 1
    while base <= n:
        size = min(A[3], n - base + 1)
        for j in range(size):
            s[base + j] = base + (j + 1) % size
        base += size
elif kind == "star":
    core = min(n, A[3])
    for i in range(1, n + 1):
        s[i] = i % core + 1 if i <= core else rng.randint(1, core)
        if i > core and rng.random() < 0.2:
            stock[i] = "1"
else:
    for i in range(1, n + 1):
        s[i] = rng.randint(1, n)
        stock[i] = "1"
if kind != "back":
    label = perm(n)
    t = [0] * (n + 1)
    st = ["0"] * (n + 1)
    for i in range(1, n + 1):
        t[label[i - 1]] = label[s[i] - 1]
        st[label[i - 1]] = stock[i]
    s, stock = t, st
print(n)
print(*s[1:])
print("".join(stock[1:]))
