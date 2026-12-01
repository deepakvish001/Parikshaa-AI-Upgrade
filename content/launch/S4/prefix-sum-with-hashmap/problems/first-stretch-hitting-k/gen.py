# Args: seed n vmode kmode. Prints one test: "n k", then the n values a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 11 bytes
# are far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short values (vmode digit,
# small, pm1, pos, zero, even, sparse), and the tests with values near 10^9 stop at about 7 * 10^4 days.
# vmode (the values):
#   digit  - random in -9..9
#   small  - random in -3..3 (many equal prefixes: first vs last occurrence matters)
#   pm1    - random -1 or +1
#   pos    - random in 1..9 (prefixes strictly grow, so every prefix value is seen once)
#   zero   - every value is 0
#   even   - random even number in -8..8
#   sparse - mostly 0, sometimes -2..2 (long runs of one prefix value: the first occurrence gives
#            a longer stretch than the last one)
#   big    - random in -10^9..10^9
#   huge   - random in 9 * 10^8..10^9 (the prefix passes 2^31 - 1 after 3 days)
# kmode (the target k):
#   pick   - k = the total of a random stretch (an answer exists)
#   late   - k = the total of a random stretch that ends in the last tenth
#   mid3   - k = the total of 3 days in the middle (huge values: k is above 2^31)
#   zero   - k = 0
#   total  - k = the total of the whole list
#   none   - k = 10^15 (no stretch reaches it)
#   odd    - k = a random odd number in -99..99 (with even values: no answer)
#   one    - k = 1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
kmode = args[3] if len(args) > 3 else "pick"
rng = random.Random(seed)
B = 10**9

if vmode == "digit":
    a = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(-3, 3) for _ in range(n)]
elif vmode == "pm1":
    a = [rng.choice((-1, 1)) for _ in range(n)]
elif vmode == "pos":
    a = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "zero":
    a = [0] * n
elif vmode == "even":
    a = [2 * rng.randint(-4, 4) for _ in range(n)]
elif vmode == "sparse":
    a = [rng.randint(-2, 2) if rng.random() < 0.3 else 0 for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(-B, B) for _ in range(n)]
elif vmode == "huge":
    a = [rng.randint(9 * B // 10, B) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)


def stretch_total(l, r):
    return sum(a[l - 1:r])


if kmode == "pick":
    x, y = rng.randint(1, n), rng.randint(1, n)
    k = stretch_total(min(x, y), max(x, y))
elif kmode == "late":
    r = rng.randint(max(1, n - n // 10), n)
    k = stretch_total(rng.randint(1, r), r)
elif kmode == "mid3":
    l = max(1, n // 2 - 1)
    k = stretch_total(l, min(n, l + 2))
elif kmode == "zero":
    k = 0
elif kmode == "total":
    k = sum(a)
elif kmode == "none":
    k = 10**15
elif kmode == "odd":
    k = 2 * rng.randint(-50, 49) + 1
elif kmode == "one":
    k = 1
else:
    raise SystemExit("unknown kmode " + kmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
