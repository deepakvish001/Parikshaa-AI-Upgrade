# Args: seed n q mode. Prints one test: n jar prices, then q questions ("1 p" or "2 l r").
# Modes:
#   small  - prices 1..9, any questions (the brute checks these)
#   random - prices 1..10^9, any questions
#   big    - prices close to 10^9 and mostly long ranges (an int total wraps after 3 jars)
#   ends   - most questions touch jar 1 or jar n: "1 1", "1 n", "2 1 n", "2 n n", "2 1 r", "2 l n"
#   points - prices 1..9 and only "1 p" questions (keeps q = 2 * 10^5 under 1 MiB)
#   anti   - prices 1..9 and every question a range over almost all jars (a loop per question)
#   max    - every price is 10^9 and the questions are the 2 ends (the biggest totals that fit in 1 MiB)
# Every test has at least 1 range question that ends at jar n.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
B = 10**9
a = []
for _ in range(n):
    if mode in ("small", "points", "anti"):
        a.append(rng.randint(1, 9))
    elif mode == "big":
        a.append(rng.randint(B - 1000, B))
    elif mode == "max":
        a.append(B)
    else:
        a.append(rng.randint(1, B))


def rand_range():
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    return min(l, r), max(l, r)


qs = []
for _ in range(q):
    if mode == "points":
        qs.append(f"1 {rng.randint(1, n)}")
    elif mode == "anti":
        qs.append(f"2 {rng.randint(1, 3)} {rng.randint(max(1, n - 2), n)}")
    elif mode == "big":
        if rng.random() < 0.1:
            qs.append(f"1 {rng.randint(1, n)}")
        else:
            qs.append(f"2 {rng.randint(1, max(1, n // 4))} {rng.randint(max(1, 3 * n // 4), n)}")
    elif mode in ("ends", "max"):
        c = rng.randint(0, 5)
        if c == 0:
            qs.append(f"1 {rng.choice((1, n))}")
        elif c == 1:
            qs.append(f"2 1 {n}")
        elif c == 2:
            qs.append(f"2 {n} {n}")
        elif c == 3:
            qs.append(f"2 1 {rng.randint(1, n)}")
        elif c == 4:
            qs.append(f"2 {rng.randint(1, n)} {n}")
        else:
            qs.append("2 1 1")
    else:
        if rng.random() < 0.3:
            qs.append(f"1 {rng.randint(1, n)}")
        else:
            l, r = rand_range()
            if rng.random() < 0.1:
                r = n
            qs.append(f"2 {l} {r}")
if mode != "points" and not any(x.startswith("2 ") and x.endswith(f" {n}") for x in qs):
    qs[rng.randrange(q)] = f"2 {rng.randint(1, n)} {n}"
print("\n".join([f"{n} {q}", " ".join(map(str, a))] + qs))
