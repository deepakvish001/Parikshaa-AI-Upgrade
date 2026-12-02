# Args: seed t n maxv mode. Prints one test: t, then t playlists, each as "n" and n song numbers.
# Size note: the statement allows a total of 2 * 10^5 songs with numbers up to 10^9, but 2 * 10^5
# numbers of 11 bytes would pass the 900 KB test cap. So the tests with 2 * 10^5 songs in all use
# maxv <= 999 (at most 4 bytes each), the single long playlists use 1.2 * 10^5 songs below about
# 1.2 * 10^5 (at most 7 bytes each), and the tests with numbers near 10^9 use up to 6 * 10^4 songs.
# Modes (for each playlist of exactly n songs):
#   random   - every song uniform in 1..maxv
#   distinct - all songs different: answer 0
#   lateclash- all different except the last 2 songs, which are equal: answer n - 1
#   earlydup - a repeated song at the front, the rest different: catches "n - distinct" vs front only
#   blocks   - a short block of songs repeated: many clashes
#   tailmix  - the first song is played again near the end, plus random songs before it
#   big      - all different songs near 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def distinct(k, lo, hi):
    return rng.sample(range(lo, hi + 1), k)


print(t)
for _ in range(t):
    if mode == "distinct":
        a = distinct(n, 1, max(maxv, n))
    elif mode == "lateclash":
        a = distinct(n - 1, 1, max(maxv, n)) if n > 1 else [1]
        if n > 1:
            a.append(a[-1])
    elif mode == "earlydup":
        a = distinct(n, 1, max(maxv, n))
        if n > 2:
            a[1] = a[0]
    elif mode == "blocks":
        b = [rng.randint(1, maxv) for _ in range(rng.randint(1, 5))]
        a = [b[i % len(b)] for i in range(n)]
    elif mode == "tailmix":
        a = distinct(n, 1, max(maxv, n))
        if n > 2:
            a[rng.randint(n // 2, n - 1)] = a[0]
    elif mode == "big":
        a = distinct(n, 10**9 - 10 * n, 10**9)
    else:
        a = [rng.randint(1, maxv) for _ in range(n)]
    print(n)
    print(" ".join(map(str, a)))
