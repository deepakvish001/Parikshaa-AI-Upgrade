# Args: seed m names kmax vmax neg blank sp mode. Prints one log: m, then the command lines.
#   names - how many different customer names are used (each 1..10 lowercase letters)
#   kmax  - an add line carries 0..kmax numbers
#   vmax  - every number has |a| <= vmax (at most 10^9); neg = 1 lets numbers be negative
#   blank - the chance, in parts of 10000, that 1 or 2 blank lines come before a command;
#           a blank line is empty or holds 1..3 spaces
#   sp    - the chance, in percent, that a gap inside a note text is 2 or 3 spaces, not 1
#   mode  - "mix": every command kind; "notes": mostly note and show; "heavy": 1 list gets
#           many numbers first, then the rest are sum and max queries on it (anti re-scan);
#           "tiny": like mix, but 1-letter names and 1-word notes, so m can reach 10^5
# The whole input stays under 10^6 bytes and the numbers under 2 * 10^5 in total.
import random
import sys

args = sys.stdin.readline().split()
seed, m, names, kmax, vmax = (int(a) for a in args[:5])
neg, blank, sp = int(args[5]), int(args[6]), int(args[7])
mode = args[8]
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"
WORDS = ["near", "gate", "2", "no", "onion", "ring", "bell", "twice", "sum", "add", "max", "show",
         "note", "flat", "B-12", "3rd", "floor", "call", "before", "1pm", "Lane", "5", "left", "of",
         "temple", "extra", "roti", "dal", "spicy", "less", "oil", "Sunday", "off", "pay:", "UPI",
         "only", "-7", "40", "C/O", "Mrs.", "Joshi's", "wait!", "why?", "a", "x", "0", "100000"]


def make_name():
    return "".join(rng.choice(LETTERS) for _ in range(rng.randint(1, 10)))


pool = list(LETTERS[:names]) if mode == "tiny" else []
while len(pool) < names:
    s = make_name() if len(pool) > 2 else "abcdefghij"[: len(pool) * 4 + 1]
    if s not in pool:
        pool.append(s)


def value():
    return rng.randint(-vmax if neg else 1, vmax)


def text():
    goal = 1 if mode == "tiny" else rng.choice([1, rng.randint(1, 30), rng.randint(1, 100), 100])
    t = rng.choice(WORDS)
    while True:
        w = rng.choice(WORDS)
        gap = " " * (rng.choice([2, 3]) if rng.randint(1, 100) <= sp else 1)
        if len(t) + len(gap) + len(w) > goal:
            break
        t += gap + w
    return t[:100].rstrip()


lines = ["0"]
total_k = 0
size = 0
budget_k = 200000


def add_line(name, k):
    global total_k
    k = min(k, budget_k - total_k)
    total_k += k
    nums = [value() for _ in range(k)]
    return " ".join(["add", name, str(k)] + [str(a) for a in nums])


def command(i):
    if mode == "heavy":
        if i < 3:
            return add_line(pool[0], kmax)
        return ("sum " if i % 2 else "max ") + pool[0]
    r = rng.random()
    if mode == "notes":
        kind = "note" if r < 0.55 else "show" if r < 0.9 else "add" if r < 0.95 else "sum"
    else:
        kind = "add" if r < 0.35 else "note" if r < 0.5 else "sum" if r < 0.67 else "max" if r < 0.84 else "show"
    name = rng.choice(pool)
    if kind == "add":
        return add_line(name, rng.randint(0, kmax))
    if kind == "note":
        return f"note {name} {text()}"
    if rng.random() < 0.08:
        name = rng.choice(LETTERS) if mode == "tiny" else make_name()  # maybe never used
    return f"{kind} {name}"


queries = 0
for i in range(m):
    if blank and rng.randint(1, 10000) <= blank:
        for _ in range(rng.randint(1, 2)):
            lines.append(" " * rng.choice([0, 0, 1, 2, 3]))
    c = command(i)
    if i == m - 1 and queries == 0 and not c.startswith(("sum", "max", "show")):
        c = "sum " + pool[0]
    if c.startswith(("sum", "max", "show")):
        queries += 1
    lines.append(c)
if blank and rng.randint(1, 10000) <= blank:
    lines.append("")
lines[0] = str(m)
out = "\n".join(lines) + "\n"
assert len(out) <= 10**6, len(out)
sys.stdout.write(out)
