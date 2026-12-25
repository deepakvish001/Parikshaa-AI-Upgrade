import random
import sys
L, R, P, W, C, T, M, S = [0], [0], [0.0], [0], [0], [0], [0], [0]


def node(width, script):
    L.append(0)
    R.append(0)
    P.append(random.random())
    W.append(width)
    C.append(script)
    T.append(width)
    M.append(width)
    S.append(1)
    return len(L) - 1


def pull(t):
    a = L[t]
    b = R[t]
    T[t] = T[a] + T[b] + W[t]
    S[t] = S[a] + S[b] + 1
    M[t] = max(M[a], M[b], W[t])


def join(a, b):
    if not a:
        return b
    if not b:
        return a
    if P[a] < P[b]:
        R[a] = join(R[a], b)
        pull(a)
        return a
    L[b] = join(a, L[b])
    pull(b)
    return b


def split(t, k):
    # the first k folios, and the rest; a stretch may be cut in two
    if not t:
        return 0, 0
    before = T[L[t]]
    if k <= before:
        x, L[t] = split(L[t], k)
        pull(t)
        return x, t
    if k >= before + W[t]:
        R[t], y = split(R[t], k - before - W[t])
        pull(t)
        return t, y
    u = node(W[t] - (k - before), C[t])
    W[t] = k - before
    rest = join(u, R[t])
    R[t] = 0
    pull(t)
    return t, rest


def glue(a, b):
    # join two lines, making one stretch of the two at the seam if they match
    if not a or not b:
        return join(a, b)
    last = a
    while R[last]:
        last = R[last]
    head = b
    while L[head]:
        head = L[head]
    if C[last] != C[head]:
        return join(a, b)
    add = W[head]
    _, b = split(b, add)
    total = W[last] + add
    t = a
    while True:
        T[t] += add
        M[t] = max(M[t], total)
        if not R[t]:
            break
        t = R[t]
    W[t] = total
    return join(a, b)


def script_stretches(ops):
    for arr in (L, R, P, W, C, T, M, S):
        del arr[1:]
    root = 0
    answers = []
    for i, op in enumerate(ops):
        if op[0] == 1:
            a, b = split(root, op[1])
            root = glue(glue(a, node(op[2], op[3])), b)
        else:
            a, rest = split(root, op[1] - 1)
            _, c = split(rest, op[2] - op[1] + 1)
            root = glue(a, c)
        answers.append(M[root])
        answers.append(S[root])  # viz: answer
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    arity = [0, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    res = script_stretches(ops)
    for i in range(0, len(res), 2):
        print(res[i], res[i + 1])


main()
