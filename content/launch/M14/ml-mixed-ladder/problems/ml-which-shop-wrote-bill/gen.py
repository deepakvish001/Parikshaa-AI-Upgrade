import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, size, kind = A[0], A[1], A[2], A[3], A[4]
ITEMS = ["aata", "dal", "gud", "chini", "namak", "tel", "chai", "besan", "poha", "rawa", "jeera", "haldi", "sabun"]
out = [str(t)]


def habit():
    """A shop's own way to write: some letters are swapped for others."""
    swap = {}
    for a, b in (("a", "e"), ("i", "ee"), ("u", "oo"), ("d", "dh"), ("n", "nn"), ("l", "ll")):
        if rng.random() < 0.5:
            swap[a] = b
    return swap


def write(swap, length):
    parts, got = [], 0
    while got < length:
        word = "".join(swap.get(ch, ch) for ch in rng.choice(ITEMS))
        parts.append(word)
        got += len(word) + 1
    return "-".join(parts)[:length].rstrip("-") or "a"


for _ in range(t):
    shops = rng.randint(1, s) if kind != "full" else s
    alpha = rng.choice([0.01, 0.1, 0.5, 1, 1, 2, 100] if kind != "full" else [0.1, 1])
    out.append("%d %g" % (shops, alpha))
    if kind == "few":
        for _ in range(shops + 1):
            out.append(" ".join("".join(rng.choice("ab-") for _ in range(rng.randint(1, 4))) for _ in range(rng.randint(1, 3))))
        continue
    if kind == "twins":
        text = " ".join(write({}, rng.randint(1, size)) for _ in range(2))
        out += [text] * shops + [" ".join(write(habit(), rng.randint(1, size)) for _ in range(3))]
        continue
    habits = [habit() for _ in range(shops)]
    for h in habits:
        out.append(" ".join(write(h, size if kind == "full" else rng.randint(1, size)) for _ in range(rng.randint(1, 4) if kind != "full" else 5)))
    long = size * (12 if kind == "long" else 5 if kind == "full" else 1)
    out.append(" ".join(write(rng.choice(habits), long if kind in ("long", "full") else rng.randint(1, long)) for _ in range(3)))
print("\n".join(out))
