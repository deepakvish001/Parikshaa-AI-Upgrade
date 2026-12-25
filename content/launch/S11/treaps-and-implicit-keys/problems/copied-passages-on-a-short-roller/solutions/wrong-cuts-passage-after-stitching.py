import random
import sys
L, R, S, V, Sm = [0], [0], [0], [0], [0]


def node(left, right, value):
    L.append(left)
    R.append(right)
    V.append(value)
    S.append(S[left] + S[right] + 1)
    Sm.append(Sm[left] + Sm[right] + value)
    return len(L) - 1


def split(t, k):
    # the first k signs and the rest, without changing any old node
    if k <= 0:
        return 0, t
    if k >= S[t]:
        return t, 0
    a = L[t]
    if k <= S[a]:
        x, y = split(a, k)
        return x, node(y, R[t], V[t])
    x, y = split(R[t], k - S[a] - 1)
    return node(a, x, V[t]), y


def join(a, b):
    if not a:
        return b
    if not b:
        return a
    if random.random() * (S[a] + S[b]) < S[a]:  # the root is chosen by size
        return node(L[a], join(R[a], b), V[a])
    return node(join(a, L[b]), R[b], V[b])


def build(values, low, high):
    if low >= high:
        return 0
    mid = (low + high) // 2
    return node(build(values, low, mid), build(values, mid + 1, high), values[mid])


def total(t, l, r):
    # sum of the signs at places l..r inside the subtree t
    if not t or r < 1 or l > S[t]:
        return 0
    if l <= 1 and r >= S[t]:
        return Sm[t]
    here = S[L[t]] + 1
    own = V[t] if l <= here <= r else 0
    return total(L[t], l, r) + own + total(R[t], l - here, r - here)


def wrapped_scroll(a, cap, ops):
    for arr in (L, R, S, V, Sm):
        del arr[1:]
    root = build(a, 0, len(a))
    answers = []
    for i, op in enumerate(ops):
        l, r = op[1], op[2]
        if op[0] == 1:
            before, after = split(root, op[3])
            head, _ = split(join(before, join(before, after)), r)
            _, piece = split(head, l - 1)
            root = join(join(before, piece), after)
            if S[root] > cap:
                _, root = split(root, S[root] - cap)
        else:
            answers.append(total(root, l, r))  # viz: answer
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    cap = int(data[2])
    pos = 3
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, wrapped_scroll(a, cap, ops))))


main()
