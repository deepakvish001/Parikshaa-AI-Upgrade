# Args: seed n m mode L alpha share. Prints one test: "n m", the prize word t, n tile strings of team A,
# then m tile strings of team B.
# Size note: n, m <= 10^5 and the A and B strings have at most 5 * 10^5 letters in all, so the tests with
# n = m = 10^5 use a prize word of at most 4 letters (pieces of about 2 letters).
# mode:
#   rand  - t: L random letters from the first `alpha` letters. With chance share/100 an A child gets a random
#           part of t (shuffled) and a B child gets the rest of a random part (shuffled); otherwise a noise word
#           of 1..L letters from the first alpha + 1 letters (it may hold a letter t does not have)
#   ones  - t = "ab", every A child holds "a", every B child holds "b": n * m pairs, the largest answer
#   long  - t has L letters; each A child holds a long part of t and each B child the rest of one of them
#   sumtrap - t's letters come in neighbour pairs like "ac"; children hold "b" + ... so that the letter sums
#           match t but the letters do not, mixed with real pairs
#   digits - t = 12 a then 12 b; children hold 1 a + 11 b or 11 a + 1 b (and a few others), so letter counts
#           written one after another without separators ("1" "11" = "11" "1") collide
#   nomatch - like rand, but B only holds words with the letter after the alphabet: no pair at all
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
L = int(args[4]) if len(args) > 4 else 4
alpha = int(args[5]) if len(args) > 5 else 3
share = int(args[6]) if len(args) > 6 else 70
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"


def shuffled(s):
    x = list(s)
    rng.shuffle(x)
    return "".join(x)


def cut(t):
    # a random split of t's tiles into 2 non-empty parts
    x = list(t)
    rng.shuffle(x)
    k = rng.randint(1, len(x) - 1)
    return "".join(x[:k]), "".join(x[k:])


def noise(maxlen, al):
    return "".join(rng.choice(letters[:al]) for _ in range(rng.randint(1, maxlen)))


A, B = [], []
if mode == "ones":
    t = "ab"
    A = ["a"] * n
    B = ["b"] * m
elif mode == "digits":
    t = "a" * 12 + "b" * 12
    for team, size in ((A, n), (B, m)):
        for _ in range(size):
            x, y = rng.choice([(1, 11)] * 7 + [(11, 1)] * 2 + [(1, 2), (11, 10)])
            team.append(shuffled("a" * x + "b" * y))
elif mode == "sumtrap":
    t = "ac" * (L // 2) if L >= 2 else "ac"
    for _ in range(n):
        A.append(rng.choice(["b", "a", "c", "bb", "ac", "ca"])[: len(t) - 1] or "b")
    for _ in range(m):
        B.append(rng.choice(["b", "a", "c", "bb", "ac", "ca", "acb"])[: len(t) - 1] or "b")
elif mode == "long":
    t = "".join(rng.choice(letters[:alpha]) for _ in range(L))
    parts = [cut(t) for _ in range(max(1, n // 2))]
    for _ in range(n):
        A.append(shuffled(rng.choice(parts)[0]))
    for _ in range(m):
        B.append(shuffled(rng.choice(parts)[1]))
else:
    t = "".join(rng.choice(letters[:alpha]) for _ in range(L))
    pool = [cut(t) for _ in range(rng.randint(1, 6))] if L >= 2 else []
    for _ in range(n):
        if pool and rng.randint(1, 100) <= share:
            A.append(shuffled(rng.choice(pool)[0]))
        else:
            A.append(noise(L, alpha + 1))
    for _ in range(m):
        if mode == "nomatch":
            B.append(letters[alpha] * rng.randint(1, L))
        elif pool and rng.randint(1, 100) <= share:
            B.append(shuffled(rng.choice(pool)[1]))
        else:
            B.append(noise(L, alpha + 1))

total = sum(map(len, A)) + sum(map(len, B))
assert total <= 500000, total
lines = [f"{n} {m}", t] + A + B
sys.stdout.write("\n".join(lines) + "\n")
