import random
import sys
L, R, S, P, V, M, From, To, F = [], [], [], [], [], [], [], [], []


def lit_left(t, h):
    # boards of t lit from its left end, when a board of height h already stands before it
    seen = 0
    while t and M[t] > h:
        push(t)
        a = L[t]
        if M[a] > h:
            seen += From[t] - From[a]
            t = a
        else:
            v = V[t]
            if v > h:
                seen += 1
                h = v
            t = R[t]
    return seen


def lit_right(t, h):
    seen = 0
    while t and M[t] > h:
        push(t)
        b = R[t]
        if M[b] > h:
            seen += To[t] - To[b]
            t = b
        else:
            v = V[t]
            if v > h:
                seen += 1
                h = v
            t = L[t]
    return seen


def pull(t):
    a = L[t]
    b = R[t]
    v = V[t]
    left = M[a]
    right = M[b]
    S[t] = S[a] + S[b] + 1
    M[t] = max(left, right, v)
    From[t] = From[a] + (v > left) + (From[b] if right > max(left, v) else 0)
    To[t] = To[b] + (v > right) + lit_right(a, max(right, v))


def flip(t):
    L[t], R[t] = R[t], L[t]
    From[t], To[t] = To[t], From[t]
    F[t] ^= 1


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


def lit_boards(a, ops):
    n = len(a)
    for arr in (L, R, S, M, From, To, F):
        arr[:] = [0] * (n + 1)
    P[:] = [random.random() for _ in range(n + 1)]
    V[:] = [0] + a
    root = build(n)
    answers = []
    for i, op in enumerate(ops):
        kind, l, r = op[0], op[1], op[2]
        head, rest = split(root, l - 1)
        mid, tail = split(rest, r - l + 1)
        if kind == 2:
            x, y = split(join(head, tail), op[3])
            root = join(join(x, mid), y)
            continue
        if kind == 1:
            flip(mid)
        else:
            answers.append(From[mid])  # viz: answer
        root = join(join(head, mid), tail)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 2, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, lit_boards(a, ops))))


main()
