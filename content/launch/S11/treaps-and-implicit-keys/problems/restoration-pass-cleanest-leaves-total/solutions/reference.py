import random
import sys
L, R, S, P, V, Sm, D = [], [], [], [], [], [], []


def pull(t):
    a = L[t]
    b = R[t]
    S[t] = S[a] + S[b] + 1
    Sm[t] = Sm[a] + Sm[b] + V[t]


def hit(t, d):
    if t:
        V[t] -= d
        Sm[t] -= d * S[t]
        D[t] += d


def push(t):
    if D[t]:
        hit(L[t], D[t])
        hit(R[t], D[t])
        D[t] = 0


def cut_below(t, x):
    # leaves with fewer than x spots, and the rest
    if not t:
        return 0, 0
    push(t)
    if V[t] < x:
        R[t], b = cut_below(R[t], x)
        pull(t)
        return t, b
    a, L[t] = cut_below(L[t], x)
    pull(t)
    return a, t


def gather(t, out):
    if t:
        push(t)
        gather(L[t], out)
        out.append(t)
        gather(R[t], out)


def put(root, u):
    L[u] = R[u] = 0
    pull(u)
    a, b = cut_below(root, V[u])
    return join(join(a, u), b)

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


def restore_leaves(a, ops):
    n = len(a)
    size = n + len(ops) + 1
    for arr in (L, R, S, V, Sm, D):
        arr[:] = [0] * size
    P[:] = [random.random() for _ in range(size)]
    V[1:n + 1] = sorted(a)
    root = build(n)
    used = n
    answers = []
    for i, op in enumerate(ops):
        kind, x = op[0], op[1]
        if kind == 1:
            low, rest = cut_below(root, x)
            middle, high = cut_below(rest, 2 * x)
            hit(middle, x)
            hit(high, x)
            moved = []
            gather(middle, moved)
            for u in moved:
                low = put(low, u)
            root = join(low, high)
        elif kind == 2:
            used += 1
            V[used] = x
            root = put(root, used)
        else:
            t, total = root, 0
            while x:
                push(t)
                left = L[t]
                if x <= S[left]:
                    t = left
                else:
                    total += Sm[left] + V[t]
                    x -= S[left] + 1
                    t = R[t]
            answers.append(total)  # viz: answer
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 1, 1, 1]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, restore_leaves(a, ops))))


main()
