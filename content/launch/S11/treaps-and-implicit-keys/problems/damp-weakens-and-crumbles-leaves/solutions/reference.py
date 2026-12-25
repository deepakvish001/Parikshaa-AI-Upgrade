import random
import sys
L, R, S, P, V, Mn, Sm, D = [], [], [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    S[t] = S[a] + S[b] + 1
    Mn[t] = min(Mn[a], Mn[b], V[t])
    Sm[t] = Sm[a] + Sm[b] + V[t]


def hit(t, d):
    if t:
        V[t] -= d
        Mn[t] -= d
        Sm[t] -= d * S[t]
        D[t] += d


def push(t):
    if D[t]:
        hit(L[t], D[t])
        hit(R[t], D[t])
        D[t] = 0


def prune(t):
    # throw out every dead leaf; only subtrees that hold one are entered
    if not t or Mn[t] > 0:
        return t
    push(t)
    L[t] = prune(L[t])
    R[t] = prune(R[t])
    if V[t] <= 0:
        return join(L[t], R[t])
    pull(t)
    return t


def cut(root, l, r):
    size = S[root]
    low = min(l - 1, size)
    head, rest = split(root, low)
    mid, tail = split(rest, min(r, size) - low)
    return head, mid, tail

def split(t, k):
    if not t:
        return 0, 0
    push(t)
    a = L[t]
    s = S[a]
    if k <= s:
        x, L[t] = split(a, k)
        pull(t)
        return x, t
    R[t], y = split(R[t], k - s - 1)
    pull(t)
    return t, y


def join(a, b):
    if not a:
        return b
    if not b:
        return a
    if P[a] < P[b]:
        push(a)
        R[a] = join(R[a], b)
        pull(a)
        return a
    push(b)
    L[b] = join(a, L[b])
    pull(b)
    return b


def build(n):
    stack = []
    for i in range(1, n + 1):
        last = 0
        while stack and P[stack[-1]] > P[i]:
            last = stack.pop()
            pull(last)
        L[i] = last
        if stack:
            R[stack[-1]] = i
        stack.append(i)
    for i in reversed(stack):
        pull(i)
    return stack[0] if stack else 0


def damp_damage(a, ops):
    n = len(a)
    size = n + len(ops) + 1
    for arr in (L, R, S, V, Mn, Sm, D):
        arr[:] = [0] * size
    P[:] = [random.random() for _ in range(size)]
    V[1:n + 1] = a
    Mn[0] = 10 ** 9
    root = build(n)
    used = n
    answers = []
    for i, op in enumerate(ops):
        kind = op[0]
        if kind == 1:
            head, mid, tail = cut(root, op[1], op[2])
            before = S[mid]
            hit(mid, op[3])
            mid = prune(mid)
            answers.append(before - S[mid])  # viz: answer
            root = join(join(head, mid), tail)
        elif kind == 2:
            head, mid, tail = cut(root, op[1], op[2])
            rest = join(head, tail)
            x, y = split(rest, min(op[3], S[rest]))
            root = join(join(x, mid), y)
        elif kind == 3:
            used += 1
            V[used] = Mn[used] = Sm[used] = op[2]
            S[used] = 1
            x, y = split(root, min(op[1], S[root]))
            root = join(join(x, used), y)
        else:
            head, mid, tail = cut(root, op[1], op[2])
            answers.append(Sm[mid])
            root = join(join(head, mid), tail)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, damp_damage(a, ops))))


main()
