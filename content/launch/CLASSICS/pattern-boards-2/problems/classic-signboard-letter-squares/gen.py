import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
sigma = {"two": 2, "three": 3, "few": 4, "wide": 26}
alpha = letters[:sigma.get(kind, 3)]


def symmetric():
    board = [[""] * L for _ in range(L)]
    for i in range(L):
        for j in range(i, L):
            board[i][j] = board[j][i] = rng.choice(alpha)
    return ["".join(row) for row in board]


def plain():
    return "".join(rng.choice(alpha) for _ in range(L))


if kind == "planted" or kind == "mixed":
    alpha = letters[: 8 if L >= 4 else 4]
limit = len(alpha) ** L
n = min(n, limit)
words = {}
tries = 0
while len(words) < n and tries < 100 * n + 100:
    tries += 1
    if kind == "planted" or (kind == "mixed" and rng.random() < 0.5):
        for w in symmetric():
            if len(words) < n:
                words[w] = 1
    elif kind == "nosquare":
        w = "z" + "".join(rng.choice("ab") for _ in range(L - 1))
        words[w] = 1
    else:
        words[plain()] = 1
words = list(words)


def squares(ws):
    heads = {}
    for w in ws:
        for k in range(L):
            heads.setdefault(w[:k], []).append(w)
    total = [0]
    rows = []

    def go(k):
        if total[0] > 3000:
            return
        if k == L:
            total[0] += 1
            return
        for w in heads.get("".join(r[k] for r in rows), []):
            rows.append(w)
            go(k + 1)
            rows.pop()

    go(0)
    return total[0]


rng.shuffle(words)
while len(words) > 1 and squares(words) > 3000:
    del words[len(words) * 9 // 10 :]
print(len(words), L)
for w in words:
    print(w)
