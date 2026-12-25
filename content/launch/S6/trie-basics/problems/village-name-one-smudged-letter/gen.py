import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, size, al = A[1], A[2], A[3], A[4]
low = A[5]
def word(lo):
    return "".join(rng.choice(al) for _ in range(rng.randint(lo, size)))
# Args: seed n q size alphabet low [mode]
# "first": each text is a listed name with its first letter changed.
# "two": each text is a listed name with one or two letters changed.
# "short": names are cut short and many texts are longer than them.
# "dups": a few names repeated thousands of times, texts equal or one letter off.
mode = A[6] if len(A) > 6 else ""
if mode == "dups":
    pool = [word(size) for _ in range(5)]
    names = [rng.choice(pool) for _ in range(n)]
elif mode == "short":
    pool = [word(size) for _ in range(30)]
    names = [rng.choice(pool)[:rng.randint(1, size)] for _ in range(n)]
else:
    names = [word(low) for _ in range(n)]
def smudge(s, spots):
    s = list(s)
    for i in spots:
        s[i] = rng.choice([c for c in al if c != s[i]])
    return "".join(s)
texts = []
for _ in range(q):
    if not mode:
        texts.append(word(low))
        continue
    s = rng.choice(names)
    s = s[:rng.randint(min(len(s), 2), len(s))]
    if mode == "first":
        s = smudge(s, [0])
    elif mode == "two":
        s = smudge(s, rng.sample(range(len(s)), min(len(s), rng.randint(1, 2))))
    elif mode == "short":
        s = rng.choice(pool)[:rng.randint(size // 2, size)]
        if rng.randint(1, 2) == 1:
            s = smudge(s, [rng.randrange(len(s))])
    else:
        s = smudge(s, rng.sample(range(len(s)), rng.randint(0, 1)))
    texts.append(s)
print(n, q)
print("\n".join(names + texts))
