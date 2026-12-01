# Args: seed n mode order. Prints one test: "n", then the n - 2 seat numbers on the chart (1..n, all
# different), leaving out 2 lost seats x < y. All stated limits fit: n = 1.4 * 10^5 is about 870 KB.
# mode (which 2 seats are lost):
#   rand  - any 2 seats
#   same  - 2 seats of the same parity (splitting by odd / even puts them in 1 group)
#   adj   - 2 neighbouring seats x and x + 1
#   ends  - seats 1 and n
#   first - seats 1 and 2
#   last  - seats n - 1 and n
#   high  - both seats in the upper half (for n > 92682 both are above 46341, so x * x passes 2^31 - 1)
#   pow   - 2 seats that differ in 1 high bit only, so the lowest set bit of x ^ y is large
# order (how the chart lists the seats): shuf, asc, desc
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
order = args[3] if len(args) > 3 else "shuf"
rng = random.Random(seed)

if mode == "same":
    while True:
        x, y = rng.sample(range(1, n + 1), 2)
        if x % 2 == y % 2:
            break
elif mode == "adj":
    x = rng.randint(1, n - 1)
    y = x + 1
elif mode == "ends":
    x, y = 1, n
elif mode == "first":
    x, y = 1, 2
elif mode == "last":
    x, y = n - 1, n
elif mode == "high":
    x, y = rng.sample(range(n // 2 + 1, n + 1), 2)
elif mode == "pow":
    top = n.bit_length() - 1
    while True:
        t = rng.randint(max(0, top - 3), top)
        x = rng.randint(1, n)
        y = x ^ (1 << t)
        if 1 <= y <= n and y != x:
            break
else:
    x, y = rng.sample(range(1, n + 1), 2)

chart = [v for v in range(1, n + 1) if v != x and v != y]
if order == "shuf":
    rng.shuffle(chart)
elif order == "desc":
    chart.reverse()

sys.stdout.write(f"{n}\n" + " ".join(map(str, chart)) + "\n")
