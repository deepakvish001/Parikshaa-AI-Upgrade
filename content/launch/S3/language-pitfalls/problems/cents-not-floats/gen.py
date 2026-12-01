# Args: seed n q mode qmode [k]. Prints one test: "n q", n amounts (1 per line), then q questions.
# Every test keeps the sum of |amounts| at most 10^15 rupees (10^17 paise).
# Amount modes (paise values, written as text in a random but valid form):
#   small - |amount| up to k rupees (default 20) with random paise
#   cents - amounts from a short list such as 0.1, 0.2, -0.3, 0.29, 1.15, -0.05: doubles go wrong
#   huge  - amounts near 10^12 rupees (or the largest share the budget allows), random paise
#   zero  - pairs +a / -a and small steps, so the balance often comes back to 0 and repeats
#   neg   - many amounts between -0.99 and -0.01, the "-0.xx" form
#   whole - whole rupees only, up to k (default 10^12), some written "5", "5.0" or "5.00"
#   max   - every amount is the largest share of the budget, positive: the totals reach 10^15
# Question modes:
#   mix   - type 1 and type 2 at random
#   sum   - only type 1
#   count - only type 2
#   full  - only type 1 over 1..n
#   short - only type 2, with a short x (0, 0.1, -0.3, 1 or 0.5), so a big test stays small
# x for type 2 is an existing balance, 1 paisa above or below one, 0, or a random value.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
qmode = args[4] if len(args) > 4 else "mix"
k = int(args[5]) if len(args) > 5 else None
rng = random.Random(seed)
AMAX = 10**14            # 10^12 rupees in paise
BUDGET = 10**17          # sum of |amounts| in paise
XMAX = 10**17            # |x| up to 10^15 rupees
cap = min(AMAX, BUDGET // n)


def text(p):
    # Paise to a valid text: "-" only for p < 0, no leading zeros, 0, 1 or 2 decimals.
    sign = "-" if p < 0 else ""
    a = abs(p)
    w, c = a // 100, a % 100
    if c == 0:
        form = rng.choice(("", ".0", ".00"))
        return sign + str(w) + form
    if c % 10 == 0 and rng.random() < 0.6:
        return sign + str(w) + "." + str(c // 10)
    return sign + str(w) + "." + str(c).zfill(2)


CENTS = [10, 20, -30, 29, -29, 115, -115, 5, -5, 70, -70, 33, -33, 1, -1, 50, -50, 1005, -1005]
amts = []
if mode == "cents":
    amts = [rng.choice(CENTS) for _ in range(n)]
elif mode == "huge":
    for _ in range(n):
        v = rng.randint(cap - cap // 1000, cap)
        amts.append(v if rng.random() < 0.6 else -v)
elif mode == "zero":
    while len(amts) < n:
        if len(amts) + 1 < n and rng.random() < 0.5:
            v = rng.randint(1, min(cap, 100 * (k or 50)))
            amts += [v, -v] if rng.random() < 0.5 else [-v, v]
        else:
            amts.append(rng.choice(CENTS))
elif mode == "neg":
    for _ in range(n):
        amts.append(-rng.randint(1, 99) if rng.random() < 0.7 else rng.randint(1, 199))
elif mode == "whole":
    top = min(cap // 100, k or 10**12)
    for _ in range(n):
        v = 100 * rng.randint(0, top)
        amts.append(v if rng.random() < 0.5 else -v)
elif mode == "max":
    amts = [cap] * n
else:
    top = min(cap, 100 * (k or 20) + 99)
    for _ in range(n):
        amts.append(rng.randint(-top, top))

assert sum(abs(a) for a in amts) <= BUDGET and all(abs(a) <= AMAX for a in amts)
bal, s = [], 0
for a in amts:
    s += a
    bal.append(s)
lines = [f"{n} {q}"] + [text(a) for a in amts]
for _ in range(q):
    kind = {"sum": 1, "full": 1, "count": 2, "short": 2}.get(qmode) or rng.choice((1, 2))
    if qmode == "short":
        lines.append("2 " + rng.choice(("0", "0.1", "-0.3", "1", "0.5")))
        continue
    if kind == 1:
        if qmode == "full":
            l, r = 1, n
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n) if rng.random() < 0.7 else n
        lines.append(f"1 {l} {r}")
    else:
        y = rng.random()
        b = rng.choice(bal)
        if y < 0.5:
            x = b
        elif y < 0.65:
            x = b + 1
        elif y < 0.8:
            x = b - 1
        elif y < 0.9:
            x = 0
        else:
            x = rng.randint(-max(abs(b), 1), max(abs(b), 1))
        x = max(-XMAX, min(XMAX, x))
        lines.append("2 " + text(x))
print("\n".join(lines))
