import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n length letters [kind]. kind: chains (every start of a long code is a code too); longstem (all
# codes share all but the last three letters); extend (every code has a partner one letter longer).
n, length, letters = A[1], A[2], A[3]
kind = A[4] if len(A) > 4 else ""
if kind:
    pool = "abcdefghijklmnopqrstuvwxyz"[:letters]

    def word(k):
        return "".join(rng.choice(pool) for _ in range(k))

    found = {}
    total = 0
    stem = word(length - 3)
    while len(found) < n:
        if kind == "chains":
            w = word(length)
            group = [w[:i] for i in range(1, length + 1)]
        elif kind == "longstem":
            group = [stem + word(3)]
        else:
            w = word(rng.randint(3, length - 1))
            group = [w, w + rng.choice(pool)]
        group = [w for w in dict.fromkeys(group) if w not in found]
        if total + sum(map(len, group)) > 200000:
            break
        total += sum(map(len, group))
        found.update(dict.fromkeys(group))
    words = list(found)
    rng.shuffle(words)
    print(len(words))
    print("\n".join(words))
    sys.exit()
seen = set()
words = []
pool = "abcdefghijklmnopqrstuvwxyz"[:letters]
total = 0
tries = 0
while len(words) < n and tries < 20 * n:
    tries += 1
    w = "".join(rng.choice(pool) for _ in range(rng.randint(1, length)))
    if w not in seen and total + len(w) <= 200000:
        seen.add(w)
        words.append(w)
        total += len(w)
print(len(words))
print("\n".join(words))
