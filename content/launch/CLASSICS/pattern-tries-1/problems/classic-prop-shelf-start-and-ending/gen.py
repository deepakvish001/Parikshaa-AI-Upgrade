import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, maxlen, kind = A[1], A[2], A[3], A[4]


def rnd(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


letters = {"two": "ab", "three": "abc", "full": "abcdefghij", "split": "ab", "miss": "abcde", "dups": "ab", "same": "a", "aaa": "a", "long": "abcdefghij"}[kind]
if kind == "dups":
    pool = [rnd(letters, 1, maxlen) for _ in range(4)]
    words = [rng.choice(pool) for _ in range(n)]
elif kind == "same":
    words = ["a" * maxlen] * n
elif kind == "aaa":
    words = ["a" * rng.randint(1, maxlen) for _ in range(n)]
elif kind in ("long", "miss"):
    words = [rnd(letters, maxlen, maxlen) for _ in range(n)]
else:
    words = [rnd(letters, 1, maxlen) for _ in range(n)]
print(n, q)
for w in words:
    print(w)
for _ in range(q):
    w = rng.choice(words)
    start = w[:rng.randint(1, len(w))]
    ending = w[-rng.randint(1, len(w)):]
    if kind == "miss":
        if rng.random() < 0.95:
            start = start[:rng.randint(1, min(2, len(start)))]
            ending = "z" + ending[1:]
    elif kind == "split":
        v = rng.choice(words)
        ending = v[-rng.randint(1, len(v)):]
    elif rng.random() < 0.2:
        start = rnd(letters, 1, maxlen)
    elif kind == "aaa" or kind == "same":
        start = "a" * rng.randint(1, maxlen)
        ending = "a" * rng.randint(1, maxlen)
    print(start, ending)
