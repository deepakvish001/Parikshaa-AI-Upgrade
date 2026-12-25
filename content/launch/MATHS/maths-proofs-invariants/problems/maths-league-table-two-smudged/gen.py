import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]


def played(strength):
    score = [0] * n
    if n <= 400:
        for i in range(n):
            for j in range(i + 1, n):
                if strength == "coin":
                    a = rng.randint(0, 2)
                elif strength == "draws":
                    a = 1
                else:
                    a = 2 if rng.random() < 0.85 else rng.randint(0, 2)
                    a = 2 - a
                score[i] += a
                score[j] += 2 - a
        return score
    if strength == "draws":
        return [n - 1] * n
    if strength == "strict":
        return [2 * i for i in range(n)]
    score = [n - 1] * n
    for _ in range(3 * n):
        i, j = rng.sample(range(n), 2)
        if score[i] >= score[j] and score[i] < 2 * (n - 1) and score[j] > 0:
            score[i] += 1
            score[j] -= 1
    return score


def keep(score, drop):
    return [s for i, s in enumerate(score) if i not in drop]


if kind == "real":
    s = played("coin")
    rng.shuffle(s)
    rows = s[2:]
elif kind == "strong":
    s = played("strong")
    rng.shuffle(s)
    rows = s[2:]
elif kind == "draws":
    rows = [n - 1] * (n - 2)
elif kind == "nudged":
    s = played("coin")
    rng.shuffle(s)
    rows = s[2:]
    if rows:
        k = rng.randrange(len(rows))
        rows[k] = max(0, rows[k] + rng.choice([-2, -1, 1, 2]))
elif kind == "random":
    rows = arr(n - 2, 0, 2 * (n - 1) + 1)
elif kind == "strict":
    rows = [2 * i for i in range(n - 2)]
    rng.shuffle(rows)
elif kind == "tops":
    rows = [2 * i for i in range(2, n)]
    rng.shuffle(rows)
elif kind == "lowclump":
    k = max(0, n - 3)
    rows = [0] * min(2, n - 2) + [n - 1] * (n - 2 - min(2, n - 2))
elif kind == "toomuch":
    rows = [2 * (n - 1)] * (n - 2)
elif kind == "nothing":
    rows = [0] * (n - 2)
elif kind == "evens":
    rows = [2 * i + 1 for i in range(n - 2)]
else:
    rows = [2 * i for i in range(n - 2)]
    if rows:
        rows[-1] += 1
    rng.shuffle(rows)
print(n)
if n > 2:
    print(*rows)
