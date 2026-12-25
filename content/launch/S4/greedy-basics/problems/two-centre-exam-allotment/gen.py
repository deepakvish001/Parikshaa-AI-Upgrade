# Args: seed n vmode. Prints one test: n, then 2n lines "a b" (travel cost to centre A and to centre B).
# Size note: the stated limits are n <= 10^5 (2 * 10^5 students) and costs up to 10^9, but 2 * 10^5 lines of
# two 10-digit numbers would be about 4.4 MB, far over the 900 KB input cap. So the tests with n = 10^5 use
# 1-digit costs ("d d" lines, 4 bytes each), and the tests with costs near 10^9 stop at n = 19000
# (38000 students, about 840 KB).
# vmode (the costs):
#   rand    - a, b uniform in 0..10^9
#   big     - a, b uniform in 9 * 10^8..10^9 (totals far past 2^31 - 1)
#   max     - every cost is 10^9 (the largest answer)
#   zero    - every cost is 0
#   small   - a, b uniform in 0..100
#   digit   - a, b uniform in 0..9
#   prefA   - every student is cheaper at A (a < b), a in 0..4 and b in 5..9 for big n, wider for small n
#   prefB   - every student is cheaper at B
#   equal   - a = b for everyone (any split gives the same total)
#   trap    - students with a tiny A cost but an even smaller B cost, mixed with students whose A cost is
#             higher but saves far more: catches "the n smallest A costs go to A"
#   late    - everyone is cheaper at A, a little in the first half of the list and very much in the second
#             half (catches giving seats in list order)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**9
m = 2 * n
wide = n <= 20000

rows = []
for i in range(m):
    if vmode == "rand":
        a, b = rng.randint(0, M), rng.randint(0, M)
    elif vmode == "big":
        a, b = rng.randint(9 * 10**8, M), rng.randint(9 * 10**8, M)
    elif vmode == "max":
        a, b = M, M
    elif vmode == "zero":
        a, b = 0, 0
    elif vmode == "small":
        a, b = rng.randint(0, 100), rng.randint(0, 100)
    elif vmode == "digit":
        a, b = rng.randint(0, 9), rng.randint(0, 9)
    elif vmode == "prefA":
        if wide:
            a = rng.randint(0, 10**6)
            b = a + rng.randint(1, 10**6)
        else:
            a, b = rng.randint(0, 4), rng.randint(5, 9)
    elif vmode == "prefB":
        if wide:
            b = rng.randint(0, 10**6)
            a = b + rng.randint(1, 10**6)
        else:
            a, b = rng.randint(5, 9), rng.randint(0, 4)
    elif vmode == "equal":
        a = rng.randint(0, M if wide else 9)
        b = a
    elif vmode == "trap":
        if rng.random() < 0.5:
            b = rng.randint(0, 3 if not wide else 1000)
            a = b + rng.randint(0, 3 if not wide else 1000)
        else:
            a = rng.randint(5 if not wide else 10**5, 9 if not wide else 10**6)
            b = a + rng.randint(0, 9 if not wide else 10**8)
            if not wide:
                b = min(b, 9)
    elif vmode == "late":
        if wide:
            a = rng.randint(0, 1000)
            b = a + (rng.randint(0, 10) if i < n else rng.randint(10**5, 10**6))
        else:
            a = rng.randint(0, 1)
            b = a + (rng.randint(0, 1) if i < n else rng.randint(5, 8))
    else:
        raise SystemExit("unknown vmode " + vmode)
    rows.append(f"{a} {b}")

sys.stdout.write(f"{n}\n" + "\n".join(rows) + "\n")
