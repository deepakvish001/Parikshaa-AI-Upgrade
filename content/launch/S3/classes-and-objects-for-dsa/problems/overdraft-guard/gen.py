# Args: seed n q mode. Prints one test.
# Modes: random (half deposits, half withdrawals, x in 1..10^9), small (x in 1..20), depmax (only deposits of 10^9,
# so balances pass 2^31), tight (withdrawals of balance - 1, balance or balance + 1), wdheavy (70% withdrawals).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
bal = [0] * (n + 1)
ops = []
for _ in range(q):
    i = rng.randint(1, n)
    if mode == "depmax":
        op, x = "dep", M
    elif mode == "small":
        op, x = rng.choice(["dep", "wd"]), rng.randint(1, 20)
    elif mode == "tight":
        if bal[i] == 0 or rng.random() < 0.4:
            op, x = "dep", rng.randint(1, M)
        else:
            op, x = "wd", min(M, max(1, bal[i] + rng.choice([-1, 0, 0, 1])))
    elif mode == "wdheavy":
        op, x = ("wd" if rng.random() < 0.7 else "dep"), rng.randint(1, M)
    else:
        op, x = rng.choice(["dep", "wd"]), rng.randint(1, M)
    if op == "dep":
        bal[i] += x
    elif x <= bal[i]:
        bal[i] -= x
    ops.append(f"{op} {i} {x}")
print(n, q)
print("\n".join(ops))
