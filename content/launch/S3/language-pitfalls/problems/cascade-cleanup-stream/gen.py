# Args: seed n m shape ops. Prints one input: n m, the n parents, then m orders.
#   shape - "rand": each record's parent is 0 or a random earlier record; "chain": record i
#           hangs under i - 1, 1 long line; "star": every record hangs under record 1; "flat": the
#           first half are top-level, the second half hang under random records of the first half;
#           "bushy": each record hangs under 1 of the 5 records just before it, so the tree is deep
#           and every record has several children
#   ops   - "mix": random orders of all 3 types; "up": closes 1, 2, 3, ... in id order, with
#           queries between them; "down": closes n, n - 1, ... (1 record each), with queries on
#           their parents; "root": closes record 1 first, then random orders
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
shape, ops = args[3], args[4]
rng = random.Random(seed)
assert 1 <= n <= 100000 and 1 <= m <= 100000

par = [0] * (n + 1)
for i in range(2, n + 1):
    if shape == "chain":
        par[i] = i - 1
    elif shape == "star":
        par[i] = 1
    elif shape == "flat":
        par[i] = 0 if i <= n // 2 else rng.randint(1, max(1, n // 2))
    elif shape == "bushy":
        par[i] = rng.randint(max(1, i - 5), i - 1)
    else:
        par[i] = 0 if rng.random() < 0.05 else rng.randint(1, i - 1)

lines = [f"{n} {m}", " ".join(str(par[i]) for i in range(1, n + 1))]


def query():
    r = rng.random()
    if r < 0.3:
        return "2"
    return f"3 {rng.randint(1, n)}"


nxt_up, nxt_down = 1, n
for k in range(m):
    if ops == "root" and k == 0:
        lines.append("1 1")
    elif ops == "up":
        if k % 2 == 0 and nxt_up <= n:
            lines.append(f"1 {nxt_up}")
            nxt_up += 1
        else:
            lines.append(query())
    elif ops == "down":
        if k % 2 == 0 and nxt_down >= 1:
            lines.append(f"1 {nxt_down}")
            nxt_down -= 1
        else:
            target = par[nxt_down + 1] if nxt_down + 1 <= n and par[nxt_down + 1] != 0 else rng.randint(1, n)
            lines.append(f"3 {target}")
    else:
        r = rng.random()
        if r < 0.25:
            lines.append(f"1 {rng.randint(1, n)}")
        else:
            lines.append(query())
sys.stdout.write("\n".join(lines) + "\n")
