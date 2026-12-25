import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]


def exact(g, mode):
    m, n = len(g), len(g[0])
    reach = [0] * n
    for i in range(m):
        for j in range(n):
            before = reach[j] | (reach[j - 1] if j else 0)
            if i == 0 and j == 0:
                before = 1
            now = before << 1 if g[i][j] == "(" else before >> 1
            now &= (2 << (m - 1 - i + n - 1 - j)) - 1
            if now and mode == 1:
                now &= -now
            reach[j] = now
    return reach[n - 1] & 1


def once(g):
    m, n = len(g), len(g[0])
    stack, seen = [(0, 0, 0)], set()
    while stack:
        i, j, have = stack.pop()
        if i >= m or j >= n or (i, j) in seen:
            continue
        seen.add((i, j))
        have += 1 if g[i][j] == "(" else -1
        if have < 0:
            continue
        if i == m - 1 and j == n - 1:
            return int(have == 0)
        stack.append((i, j + 1, have))
        stack.append((i + 1, j, have))
    return 0


def noisy(m, n, p):
    return ["".join("(" if rng.random() < p else ")" for _ in range(n)) for _ in range(m)]


def planted(m, n, p):
    g = [list(row) for row in noisy(m, n, p)]
    length = m + n - 1
    if length % 2 == 0:
        word, have = "", 0
        for k in range(length):
            left = length - k
            if have == 0 or (have < left and rng.random() < 0.5):
                word, have = word + "(", have + 1
            else:
                word, have = word + ")", have - 1
        i = j = 0
        for k, ch in enumerate(word):
            g[i][j] = ch
            if k + 1 < length:
                if i + 1 < m and (j + 1 >= n or rng.random() < 0.5):
                    i += 1
                else:
                    j += 1
    return ["".join(row) for row in g]


def even_size(lo, hi):
    while True:
        m, n = rng.randint(lo, hi), rng.randint(lo, hi)
        if (m + n) % 2 == 1:
            return m, n


grounds = []
if kind == "open":
    for _ in range(t):
        m, n = size, size - 1
        g = ["(" * n for _ in range(m)]
        grounds.append(g)
else:
    for _ in range(t):
        if kind == "mix":
            m, n = rng.randint(1, size), rng.randint(1, size)
            grounds.append(noisy(m, n, rng.choice([0.3, 0.5, 0.7])))
        elif kind == "plant":
            m, n = even_size(1, size)
            grounds.append(planted(m, n, rng.choice([0.2, 0.5, 0.8])))
        elif kind == "full":
            grounds.append(planted(size, size - 1, rng.choice([0.45, 0.5, 0.55])) if rng.random() < 0.5 else noisy(size, size - 1, 0.5))
        else:
            for _try in range(600):
                m, n = even_size(2, size)
                g = planted(m, n, rng.choice([0.4, 0.5, 0.6])) if rng.random() < 0.5 else noisy(m, n, 0.5)
                if exact(g, 0) != (exact(g, 1) if kind == "low" else once(g)):
                    break
            grounds.append(g)
print(len(grounds))
for g in grounds:
    print(len(g), len(g[0]))
    for row in g:
        print(row)
