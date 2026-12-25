# Args: seed n m mode [A]. Prints one test: the text t (n letters) and the pattern p (about m letters).
# A (default 26) is how many letters of the alphabet are used: a, b, ... up to the A-th letter.
# mode:
#   rand   - t and p are random over the first A letters (the answer may or may not exist)
#   sub    - p is m letters picked from one random piece of t, so an answer always exists
#   rare   - t is random over the first A letters (A <= 25) and ends with 'z'; p holds one 'z'.
#            The answer is a suffix, and a slow solution walks from every start to the end.
#   none   - like rare, but t has no 'z' at all: the answer is NONE after a full scan
#   heavy  - p is m letters over only 2 letters, so p repeats letters many times
#   tie    - several different orders of p, each surrounded by letters not in p:
#            many shortest windows of the same length, with different text
#   whole  - t = 'a', then letters from b..y, then 'c'... the only window is all of t (p = "ac")
#   same   - t is n copies of 'k', p is m copies of 'k'
#   late   - the first window that covers p is long and the shortest one (exactly the letters of p)
#            comes near the end, followed by more letters: stopping at the first window, or keeping
#            a window that is never shrunk fully, is wrong

import random
import sys

args = sys.stdin.readline().split()
seed, n, m, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
A = int(args[4]) if len(args) > 4 else 26
rng = random.Random(seed)
ALPHA = "abcdefghijklmnopqrstuvwxyz"
letters = ALPHA[:A]


def rand_text(k, pool):
    return "".join(rng.choice(pool) for _ in range(k))


if mode == "rand":
    t = rand_text(n, letters)
    p = rand_text(m, letters)
elif mode == "sub":
    t = rand_text(n, letters)
    L = rng.randint(m, n)
    s = rng.randint(0, n - L)
    piece = list(t[s:s + L])
    rng.shuffle(piece)
    p = "".join(piece[:m])
elif mode == "rare":
    pool = letters if A <= 25 else ALPHA[:25]
    t = rand_text(n - 1, pool) + "z"
    p = rand_text(m - 1, pool) + "z"
    p = "".join(rng.sample(p, len(p)))
elif mode == "none":
    pool = letters if A <= 25 else ALPHA[:25]
    t = rand_text(n, pool)
    p = rand_text(m - 1, pool) + "z"
elif mode == "heavy":
    t = rand_text(n, letters)
    a, b = rng.sample(letters, 2)
    k = rng.randint(1, m - 1) if m > 1 else 1
    p = a * k + b * (m - k)
elif mode == "tie":
    base = rand_text(m, letters[: max(1, A // 2)])
    filler = letters[max(1, A // 2):] or "z"
    parts = []
    size = 0
    while size < n:
        gap = rand_text(rng.randint(1, 6), filler)
        word = list(base)
        rng.shuffle(word)
        piece = gap + "".join(word)
        parts.append(piece)
        size += len(piece)
    t = "".join(parts)[:n]
    p = base
elif mode == "whole":
    t = "a" + rand_text(n - 2, "bdefghijklmnopqrstuvwxy") + "c"
    p = "ac"
elif mode == "same":
    t = "k" * n
    p = "k" * m
elif mode == "late":
    p = "".join(rng.choice("abc") for _ in range(m - 1)) + "a"
    filler = "defghijklmnopqrstuvwxyz"
    head = list(rand_text(n // 2, filler))
    for i, ch in enumerate(p):
        head[i * (len(head) - 1) // max(1, len(p) - 1)] = ch
    block = "".join(rng.sample(p, len(p)))
    t = "".join(head) + rand_text(n // 4, filler) + block
    t += rand_text(n - len(t), filler)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(t + "\n" + p + "\n")
