import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: n mode (after the seed). mode "mixed", "erase", "rare" random key mixes,
# "letters" no erase or send; "overerase" many erases on an empty draft, then typing;
# "flicker" a long draft, then erase and type by turns; "bursts" long messages,
# each sent and followed by erases; "drain" type, then erase past the start.

n, mode = A[1], A[2]
if mode == "letters":
    out = [rng.choice("abcdefgh") for _ in range(n)]
elif mode == "overerase":
    out = ["<"] * (n // 2) + [rng.choice("abcdefgh") for _ in range(n - n // 2)]
elif mode == "flicker":
    out = [rng.choice("abcdefgh") for _ in range(n // 2)]
    while len(out) < n:
        out += ["<", rng.choice("abcdefgh")]
    out = out[:n]
elif mode == "bursts":
    out = []
    while len(out) < n:
        out += [rng.choice("abcdefgh") for _ in range(rng.randint(500, 1500))]
        out += ["!"] + ["<"] * rng.randint(1, 30)
    out = out[:n]
elif mode == "drain":
    third = n * 2 // 5
    out = [rng.choice("abcdefgh") for _ in range(third)]
    out += ["<"] * (third + n // 10)
    out += [rng.choice("abcdefgh") for _ in range(n - len(out))]
else:
    weights = {"mixed": [70, 20, 10], "erase": [45, 53, 2], "rare": [999, 1, 0]}[mode]
    out = []
    for _ in range(n):
        kind = rng.choices([0, 1, 2], weights)[0]
        out.append(rng.choice("abcdefgh") if kind == 0 else "<" if kind == 1 else "!")
print("".join(out))
