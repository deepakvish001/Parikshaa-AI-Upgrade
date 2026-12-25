import random
import sys
L, R, S, P, F, U = [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    S[t] = S[a] + S[b] + 1
    U[a] = t
    U[b] = t


def flip(t):
    L[t], R[t] = R[t], L[t]
    F[t] ^= 1


def push(t):
    if F[t]:
        flip(L[t])
        flip(R[t])
        F[t] = 0


def locate(x):
    # the place of leaf x counted from the top of its bundle, and the bundle's root
    path = [x]
    while U[path[-1]]:
        path.append(U[path[-1]])
    for t in reversed(path):
        push(t)  # from the root down
    place = S[L[x]] + 1
    t = x
    while U[t]:
        up = U[t]
        if R[up] == t:
            place += S[L[up]] + 1
        t = up
    return place, t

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


def bundle_places(n, ops):
    for arr in (L, R, S, F, U):
        arr[:] = [0] * (n + 1)
    P[:] = [random.random() for _ in range(n + 1)]
    build(n)
    answers = []
    for i, op in enumerate(ops):
        kind, x = op[0], op[1]
        place, root = locate(x)
        if kind == 1:
            if place > 1:
                top, under = split(root, place - 1)
                U[top] = U[under] = 0
        elif kind == 2:
            other = locate(op[2])[1]
            if other != root:
                if op[3]:
                    flip(root)
                U[join(other, root)] = 0
        elif kind == 3:
            answers.append(place)  # viz: answer
        else:
            second_place, other = locate(op[2])
            answers.append(abs(place - second_place) - 1 if other == root else -1)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    arity = [0, 1, 3, 1, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, bundle_places(n, ops))))


main()
