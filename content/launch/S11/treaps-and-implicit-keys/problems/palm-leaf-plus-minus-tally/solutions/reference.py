import random
import sys
L, R, S, P, V, A, F = [], [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    s = S[a]
    m = V[t] - A[b]
    A[t] = A[a] + (-m if s & 1 else m)
    S[t] = s + S[b] + 1


def flip(t):
    L[t], R[t] = R[t], L[t]
    F[t] ^= 1
    if not S[t] & 1:
        A[t] = -A[t]


def push(t):
    if F[t]:
        flip(L[t])
        flip(R[t])
        F[t] = 0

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


def alternating_readings(a, ops):
    n = len(a)
    for arr in (L, R, S, A, F):
        arr[:] = [0] * (n + 1)
    P[:] = [random.random() for _ in range(n + 1)]
    V[:] = [0] + a
    root = build(n)
    answers = []
    for i, op in enumerate(ops):
        kind, l, r = op[0], op[1], op[2]
        head, rest = split(root, l - 1)
        mid, tail = split(rest, r - l + 1)
        if kind == 1:
            x, y = split(join(head, tail), op[3])
            root = join(join(x, mid), y)
            continue
        if kind == 2:
            flip(mid)
        else:
            answers.append(A[mid])  # viz: answer
        root = join(join(head, mid), tail)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, alternating_readings(a, ops))))


main()
