import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n length letters top, or seed mode n:
#   ties    all calls equal, so only the alphabet decides the order
#   chains  names that are starts of each other, the longer ones called more
#   crowd   every name has the same first 15 letters
#   fewcalls only the calls 0, 1 and 10^9, so there are very many equal calls
def shaped(mode, n):
    seen = {}
    while len(seen) < n:
        if mode == "ties":
            seen["".join(rng.choice("abc") for _ in range(rng.randint(1, 12)))] = 7
        elif mode == "chains":
            w = "".join(rng.choice("abcd") for _ in range(20))
            for i in range(rng.randint(1, 5), 21):
                if len(seen) < n:
                    seen.setdefault(w[:i], i)
        elif mode == "crowd":
            w = "a" * 15 + "".join(rng.choice("abcde") for _ in range(rng.randint(1, 5)))
            seen[w] = rng.randint(0, 10 ** 9)
        else:
            w = "".join(rng.choice("abcde") for _ in range(rng.randint(1, 9)))
            seen[w] = rng.choice([0, 1, 10 ** 9])
    rows = list(seen.items())
    rng.shuffle(rows)
    print(len(rows))
    for w, c in rows:
        print(w, c)


if isinstance(A[1], str):
    shaped(A[1], A[2])
    sys.exit()
n, length, letters, top = A[1], A[2], A[3], A[4]
pool = "abcdefghijklmnopqrstuvwxyz"[:letters]
seen = {}
tries = 0
while len(seen) < n and tries < 30 * n:
    tries += 1
    w = "".join(rng.choice(pool) for _ in range(rng.randint(1, length)))
    seen[w] = rng.randint(0, top)
print(len(seen))
for w, c in seen.items():
    print(w, c)
