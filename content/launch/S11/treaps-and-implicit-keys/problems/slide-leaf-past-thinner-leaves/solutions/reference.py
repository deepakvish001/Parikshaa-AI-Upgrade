import random
import sys
L, R, S, P, V, M, F = [], [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    S[t] = S[a] + S[b] + 1
    M[t] = max(M[a], M[b], V[t])


def flip(t):
    L[t], R[t] = R[t], L[t]
    F[t] ^= 1


def push(t):
    if F[t]:
        flip(L[t])
        flip(R[t])
        F[t] = 0


def thinner(t, h):
    # how many leaves at the start of this piece are thinner than h
    skipped = 0
    while t:
        push(t)  # on the way down
        if M[L[t]] >= h:
            t = L[t]
        elif V[t] >= h:
            return skipped + S[L[t]]
        else:
            skipped += S[L[t]] + 1
            t = R[t]
    return skipped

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


def slide_leaves(a, ops):
    n = len(a)
    size = n + len(ops) + 1
    for arr in (L, R, S, M, F, V):
        arr[:] = [0] * size
    P[:] = [random.random() for _ in range(size)]
    V[1:n + 1] = a
    root = build(n)
    used = n
    answers = []
    for i, op in enumerate(ops):
        kind = op[0]
        if kind == 1:
            head, rest = split(root, op[1] - 1)
            leaf, tail = split(rest, 1)
            k = thinner(tail, V[leaf])
            passed, far = split(tail, k)
            root = join(join(head, passed), join(leaf, far))
            answers.append(op[1] + k)  # viz: answer
        elif kind == 2:
            head, rest = split(root, op[1] - 1)
            mid, tail = split(rest, op[2] - op[1] + 1)
            flip(mid)
            root = join(join(head, mid), tail)
        elif kind == 3:
            used += 1
            V[used] = M[used] = op[2]
            S[used] = 1
            head, tail = split(root, op[1])
            root = join(join(head, used), tail)
        else:
            head, rest = split(root, op[1] - 1)
            leaf, tail = split(rest, 1)
            answers.append(V[leaf])
            root = join(head, join(leaf, tail))
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 1, 2, 2, 1]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, slide_leaves(a, ops))))


main()
