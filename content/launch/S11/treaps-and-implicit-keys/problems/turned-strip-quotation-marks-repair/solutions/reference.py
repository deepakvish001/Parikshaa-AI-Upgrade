import random
import sys
L, R, S, P, V, Sum, Lo, Hi, Lo2, Hi2, Fr, Fi = [], [], [], [], [], [], [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    v = V[t]
    S[t] = S[a] + S[b] + 1
    Sum[t] = Sum[a] + v + Sum[b]
    x = Sum[a] + v
    Lo[t] = min(Lo[a], x + Lo[b])
    Hi[t] = max(Hi[a], x + Hi[b])
    y = Sum[b] + v
    Lo2[t] = min(Lo2[b], y + Lo2[a])
    Hi2[t] = max(Hi2[b], y + Hi2[a])


def apply(t, rev, inv):
    # Lo, Hi: smallest and largest sum of a beginning; Lo2, Hi2: of an ending
    if not t:
        return
    if rev:
        L[t], R[t] = R[t], L[t]
        Lo[t], Lo2[t] = Lo2[t], Lo[t]
        Hi[t], Hi2[t] = Hi2[t], Hi[t]
        Fr[t] ^= 1
    if inv:
        V[t] = -V[t]
        Sum[t] = -Sum[t]
        Lo[t], Hi[t] = -Hi[t], -Lo[t]
        Lo2[t], Hi2[t] = -Hi2[t], -Lo2[t]
        Fi[t] ^= 1


def push(t):
    if Fr[t] or Fi[t]:
        apply(L[t], Fr[t], Fi[t])
        apply(R[t], Fr[t], Fi[t])
        Fr[t] = Fi[t] = 0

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


def pairing_repairs(a, ops):
    n = len(a)
    for arr in (L, R, S, V, Sum, Lo, Hi, Lo2, Hi2, Fr, Fi):
        arr[:] = [0] * (n + 1)
    P[:] = [random.random() for _ in range(n + 1)]
    V[1:] = [1 if c == "(" else -1 for c in a]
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
            apply(mid, 1, 1)
        elif kind == 3:
            apply(mid, 0, 1)
        elif S[mid] % 2:
            answers.append(-1)
        else:
            closing = -Lo[mid]
            opening = Sum[mid] + closing
            answers.append((closing + 1) // 2 + (opening + 1) // 2)  # viz: answer
        root = join(join(head, mid), tail)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = data[pos].decode()
    pos += 1
    arity = [0, 2, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, pairing_repairs(a, ops))))


main()
