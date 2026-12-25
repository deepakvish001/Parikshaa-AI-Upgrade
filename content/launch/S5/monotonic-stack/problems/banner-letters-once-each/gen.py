# Args: seed t n k [mode]. Prints one test: t banners, each of length n, using the first k letters a..(a+k-1).
# mode: random (default), up (letters rising, repeated), down (letters falling, repeated), one (a single letter),
#       late (random, but every letter's last copy is near the end), mixed (random lengths 1..n), pairs (each
#       letter twice in a row, shuffled blocks), trap (letters k-1..1 once each, falling, then letter a repeated:
#       every letter is forced, and trying a..z for each pick fails many times), lonea (random b.. and one a at the very
#       end: no letter may be thrown out for the a), rare (two common letters, every other letter exactly once).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
letters = [chr(ord("a") + i) for i in range(k)]


def one(m):
    if mode == "up":
        return "".join(letters[i % k] for i in range(m))
    if mode == "down":
        return "".join(letters[k - 1 - i % k] for i in range(m))
    if mode == "one":
        return rng.choice(letters) * m
    if mode == "late":
        body = [rng.choice(letters) for _ in range(max(0, m - k))]
        tail = letters[:]
        rng.shuffle(tail)
        return "".join(body + tail)[:m] if m >= k else "".join(tail[:m])
    if mode == "pairs":
        s = []
        while len(s) < m:
            c = rng.choice(letters)
            s += [c, c]
        return "".join(s[:m])
    if mode == "trap":
        head = "".join(reversed(letters[1:]))[:m]
        return head + "a" * (m - len(head))
    if mode == "lonea":
        return "".join(rng.choice(letters[1:]) for _ in range(m - 1)) + "a"
    if mode == "rare":
        common = rng.sample(letters, 2)
        s = [rng.choice(common) for _ in range(m)]
        others = [c for c in letters if c not in common][:m]
        for pos, c in zip(rng.sample(range(m), len(others)), others):
            s[pos] = c
        return "".join(s)
    return "".join(rng.choice(letters) for _ in range(m))


lines = [str(t)]
for _ in range(t):
    m = rng.randint(1, n) if mode == "mixed" else n
    lines.append(one(m))
print("\n".join(lines))
