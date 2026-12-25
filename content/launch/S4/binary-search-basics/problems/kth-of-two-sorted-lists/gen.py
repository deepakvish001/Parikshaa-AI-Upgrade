# Args: seed n m q vmode qmode. Prints one test: "n m q", gate A's serials, gate B's serials, then q lines "a b k".
# Size note: the stated limits are n, m <= 10^5, q <= 10^5 and serials up to 10^9, but a test at all of them at
# once would be far over the 900 KB input cap (2 * 10^5 serials of 10 digits alone are 2.2 MB). So the tests
# with n = m = 10^5 use short serials (vmode digit/small), the tests with q = 10^5 use small rolls, and the
# tests with 10-digit serials stop at about 3 * 10^4 tickets per gate.
# vmode (the two rolls; each roll is sorted, repeats allowed):
#   big        - random serials in 1..10^9
#   small      - random serials in 1..99 (many repeats inside a roll and across the rolls)
#   digit      - random serials in 1..9
#   max        - every serial is 10^9 (and the upper end of the range is used)
#   disjoint   - every serial of A is smaller than every serial of B
#   above      - every serial of A is larger than every serial of B
#   interleave - A holds odd serials, B even ones, close together
#   same       - B is a copy of A's first m serials
#   onerepeat  - long runs of the same serial on both rolls (catches counting repeats wrongly)
# qmode (the draws):
#   rand   - a in 0..n, b in 0..m (a + b >= 1), k in 1..a + b
#   full   - a = n, b = m, k random
#   late   - a and b near n and m, k near a + b (the most work for a merge per draw)
#   ends   - k = 1 or k = a + b
#   zero   - a = 0 or b = 0 (one gate has sold nothing)
#   part   - a and b well below n and m (the unsold tickets must be ignored)
#   seam   - k is a, a + 1, b or b + 1 (the split falls where one sold part ends)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "big"
qmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)
V = 10**9


def roll(size, lo, hi):
    return sorted(rng.randint(lo, hi) for _ in range(size))


if vmode == "big":
    A, B = roll(n, 1, V), roll(m, 1, V)
elif vmode == "small":
    A, B = roll(n, 1, 99), roll(m, 1, 99)
elif vmode == "digit":
    A, B = roll(n, 1, 9), roll(m, 1, 9)
elif vmode == "max":
    A, B = [V] * n, [V] * m
elif vmode == "disjoint":
    A, B = roll(n, 1, V // 2), roll(m, V // 2 + 1, V)
elif vmode == "above":
    A, B = roll(n, V // 2 + 1, V), roll(m, 1, V // 2)
elif vmode == "interleave":
    A = [2 * i + 1 for i in range(n)]
    B = [2 * i + 2 for i in range(m)]
elif vmode == "same":
    A = roll(n, 1, V)
    B = sorted((A * (m // n + 1))[:m])
elif vmode == "onerepeat":
    A = sorted(rng.choice([7, 7, 7, 40, 40, 900]) for _ in range(n))
    B = sorted(rng.choice([7, 40, 40, 40, 900, 900]) for _ in range(m))
else:
    raise SystemExit("unknown vmode " + vmode)


def draw():
    if qmode == "full":
        a, b = n, m
    elif qmode == "late":
        a = rng.randint(max(0, n - n // 50), n)
        b = rng.randint(max(0, m - m // 50), m)
        if a + b == 0:
            a = n
        return a, b, rng.randint(max(1, a + b - (a + b) // 50), a + b)
    elif qmode == "zero":
        if rng.random() < 0.5:
            a, b = 0, rng.randint(1, m)
        else:
            a, b = rng.randint(1, n), 0
    elif qmode == "part":
        a, b = rng.randint(0, max(1, n // 3)), rng.randint(0, max(1, m // 3))
        if a + b == 0:
            a = 1
    else:
        a, b = rng.randint(0, n), rng.randint(0, m)
        if a + b == 0:
            a = 1
    if qmode == "seam":
        return a, b, max(1, min(a + b, rng.choice([a, a + 1, b, b + 1])))
    if qmode == "ends":
        a, b = rng.randint(0, n), rng.randint(0, m)
        if a + b == 0:
            b = m
        return a, b, rng.choice([1, a + b])
    return a, b, rng.randint(1, a + b)


lines = [f"{n} {m} {q}", " ".join(map(str, A)), " ".join(map(str, B))]
for _ in range(q):
    a, b, k = draw()
    lines.append(f"{a} {b} {k}")
sys.stdout.write("\n".join(lines) + "\n")
