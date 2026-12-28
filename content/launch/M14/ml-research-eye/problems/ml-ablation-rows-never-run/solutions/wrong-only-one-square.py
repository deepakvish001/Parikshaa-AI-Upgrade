import sys
import numpy as np

P = 2147483647


def rows_of(runs, k):
    x = np.array([[c == "1" for c in r] for r in runs], dtype=np.int64)
    i, j = np.triu_indices(k, 1)
    return np.hstack((np.ones((len(x), 1), dtype=np.int64), x, x[:, i] * x[:, j]))


def reduced(rows):
    rows = rows.copy()
    pivots, r = [], 0
    for c in range(rows.shape[1]):
        hit = np.flatnonzero(rows[r:, c])
        if len(hit) == 0:
            continue
        h = r + hit[0]
        rows[[r, h]] = rows[[h, r]]
        rows[r] = rows[r] * pow(int(rows[r, c]), P - 2, P) % P
        f = rows[:, c].copy()
        f[r] = 0
        rows = (rows - f[:, None] * rows[r]) % P
        pivots.append(c)
        r += 1
        if r == len(rows):
            break
    return rows[:r], pivots


def scaled(V):
    """The rows that are not zero, each divided by its first number that is not zero, without repeats."""
    V = V[V.any(axis=1)]
    if len(V) == 0:
        return V
    x = V[np.arange(len(V)), (V != 0).argmax(axis=1)]
    inv, e = np.ones_like(x), P - 2
    while e:
        if e & 1:
            inv = inv * x % P
        x = x * x % P
        e >>= 1
    V = V * inv[:, None] % P
    _, keep = np.unique([hash(v.tobytes()) for v in V], return_index=True)
    return V[keep]


def take_out(V, v):
    """V without its share of the scaled row v."""
    return (V - V[:, [(v != 0).argmax()]] * v) % P


def two_do(V, T):
    V = scaled(V)
    return len(scaled(take_out(V, scaled(T[None])[0]))) < len(V)


def blind(runs, k):
    R, pivots = reduced(rows_of(runs, k))
    p = R.shape[1]
    rest = [c for c in range(p) if c not in pivots]
    group = list(range(p))
    touched = set(rest)
    for c in rest:
        for i in np.flatnonzero(R[:, c]):
            touched.add(pivots[i])
            old, new = group[pivots[i]], group[c]
            group = [new if g == old else g for g in group]
    names = {}
    return len(rest), [names.setdefault(group[c], len(names) + 1) if c in touched else 0 for c in range(p)]


def fewest_extra(runs, k, a, b):
    R, pivots = reduced(rows_of(runs, k))
    p = R.shape[1]
    where = a
    if b:
        i, j = np.triu_indices(k, 1)
        where = 1 + k + int(np.flatnonzero((i == a - 1) & (j == b - 1))[0])
    T = np.zeros((1, p), dtype=np.int64)
    T[0, where] = 1
    V = np.vstack((T, rows_of([format(x, "0%db" % k) for x in range(2 ** k)], k)))
    for i, c in enumerate(pivots):
        V = (V - V[:, [c]] * R[i]) % P
    T, V = V[0], scaled(V[1:])
    if not T.any():
        return 0
    have, best = set(runs), 4
    on = [q for q in (a, b) if q]
    for x in range(2 ** k):
        s = list(format(x, "0%db" % k))
        if not b and any(s[q] == "1" for q in range(k) if q != a - 1):
            continue
        need = set()
        for y in range(2 ** len(on)):
            for z, q in enumerate(on):
                s[q - 1] = str(y >> z & 1)
            need.add("".join(s))
        best = min(best, len(need - have))
    return best
    if (V == scaled(T[None])[0]).all(axis=1).any():
        return 1
    if two_do(V, T):
        return 2
    for v in V:
        if two_do(take_out(V, v), take_out(T[None], v)[0]):
            return 3
    return 4


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, a, b = [int(x) for x in data[at:at + 4]]
        runs = data[at + 4:at + 4 + m]
        at += 4 + m
        count, labels = blind(runs, k)
        print(count)
        print(*labels)
        print(fewest_extra(runs, k, a, b))


main()
