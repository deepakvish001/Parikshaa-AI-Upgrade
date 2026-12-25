import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
big = n > 500
letters = 'ab' if kind == 'twoletters' else 'abc' if not big else 'abcdefghij'
names = []
seen = set()
if kind == 'chain':
    names = ['a' * i for i in range(1, n + 1)]
    rng.shuffle(names)
else:
    cap = (16 if kind == 'twoletters' else 10) if big else 5
    if kind == 'deep':
        base = 'abcabcab'
    while len(names) < n:
        length = rng.randint(1, cap)
        if kind == 'deep':
            s = base[:rng.randint(1, 8)] + ''.join(rng.choice('abcd') for _ in range(rng.randint(0, 2))) + ''.join(rng.choice('abcdefgh') for _ in range(rng.randint(0, 2)))
        else:
            s = ''.join(rng.choice(letters) for _ in range(length))
        if kind == 'prefix' and names and rng.random() < 0.5:
            s = (rng.choice(names) + rng.choice(letters))[:cap]
        if s in seen:
            if not big and len(seen) > n + 20:
                pass
            s = s + rng.choice(letters) + rng.choice(letters)
            if s in seen:
                continue
        seen.add(s)
        names.append(s)
if kind == 'ties':
    score = [rng.choice([5, 7]) for _ in range(n)]
elif kind == 'chain':
    score = [rng.randint(1, 3) for _ in range(n)]
else:
    score = [rng.randint(1, 10**9 if big else 6) for _ in range(n)]
k = rng.randint(1, min(n, 4))
if kind == 'onek':
    k = 1
if kind == 'bigk':
    k = max(1, n - rng.randint(0, 2))
if big and kind in ('random', 'deep', 'ties', 'twoletters'):
    k = rng.randint(1, 5)
print(n, k)
for s, v in zip(names, score):
    print(s, v)
