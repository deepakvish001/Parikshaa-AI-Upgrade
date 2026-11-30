# Args: seed n k vmax faults rate idmode. Prints one ledger: n, then n entries.
#   k      - at most k accounts are opened
#   vmax   - amounts are from 1..vmax (at most 10^9); with 10^9 balances pass 2^31
#   faults - letters for the kinds of broken entries to mix in, or "none":
#            s  transfer from an account to itself, with enough money (it would otherwise pass)
#            o  withdraw or transfer more than the balance
#            p  withdraw or transfer from an account that was never opened, and later a deposit
#               to that same number (a program that creates accounts on read accepts it)
#            u  deposit to, or transfer to, an account that was never opened
#            d  open an account that is already open
#   rate   - the chance that an entry is a broken one, in parts of 10000 (100 = 1%)
#   idmode - "small": account numbers from 1..2k; "wide": random numbers from 1..10^9
# Every other entry follows all the rules, so the ledger keeps a clear story.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, vmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
faults = args[4] if len(args) > 4 else "none"
rate = int(args[5]) / 10000 if len(args) > 5 else 0.0
idmode = args[6] if len(args) > 6 else "small"
rng = random.Random(seed)
TOP = 10**9
if faults == "none":
    faults, rate = "", 0.0

if idmode == "wide":
    pool = rng.sample(range(1, TOP + 1), 2 * k)
else:
    pool = list(range(1, 2 * k + 1))
    rng.shuffle(pool)
fresh = pool[:k]          # numbers we may open, in order
never = pool[k:]          # numbers that are never opened
opened, bal = [], {}
pending = []              # never-opened numbers that a phantom entry has touched
lines = []


def amount():
    return rng.randint(1, vmax)


def valid():
    r = rng.random()
    if not opened or (len(opened) < k and r < 0.12):
        x = fresh[len(opened)]
        opened.append(x)
        bal[x] = 0
        return f"O {x}"
    x = rng.choice(opened)
    if bal[x] == 0 or r < 0.45:
        v = amount()
        bal[x] += v
        return f"D {x} {v}"
    v = rng.randint(1, min(bal[x], TOP))
    if len(opened) < 2 or r < 0.7:
        bal[x] -= v
        return f"W {x} {v}"
    y = rng.choice(opened)
    while y == x:
        y = rng.choice(opened)
    bal[x] -= v
    bal[y] += v
    return f"T {x} {y} {v}"


def broken():
    f = rng.choice(faults)
    rich = [a for a in opened if bal[a] > 0]
    if f == "s" and rich:
        x = rng.choice(rich)
        return f"T {x} {x} {rng.randint(1, min(bal[x], TOP))}"
    if f == "o" and opened:
        x = rng.choice(opened)
        if bal[x] < TOP:
            v = rng.randint(bal[x] + 1, min(TOP, bal[x] + vmax))
            others = [a for a in opened if a != x]
            if others and rng.random() < 0.5:
                return f"T {x} {rng.choice(others)} {v}"
            return f"W {x} {v}"
    if f == "p":
        if pending and rng.random() < 0.5:
            return f"D {pending.pop()} {amount()}"
        u = rng.choice(never)
        pending.append(u)
        if opened and rng.random() < 0.5:
            return f"T {u} {rng.choice(opened)} {amount()}"
        return f"W {u} {amount()}"
    if f == "u" and opened:
        u = rng.choice(never)
        if rng.random() < 0.5:
            return f"D {u} {amount()}"
        return f"T {rng.choice(opened)} {u} {rng.randint(1, max(1, min(bal[opened[0]], TOP)))}"
    if f == "d" and opened:
        return f"O {rng.choice(opened)}"
    return None


for _ in range(n):
    e = broken() if rate and rng.random() < rate else None
    if e is None:
        e = valid()
    lines.append(e)
print(n)
print("\n".join(lines))
