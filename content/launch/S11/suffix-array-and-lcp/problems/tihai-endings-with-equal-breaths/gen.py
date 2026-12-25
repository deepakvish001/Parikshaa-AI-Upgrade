import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, g, kind = A[1], A[2], A[3]


def word(k, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(k))


if kind == "two":
    s = word(n)
elif kind == "three":
    s = word(n, "abc")
elif kind == "all":
    s = "a" * n
elif kind == "period":
    p = word(rng.randint(2, 4), "abc")
    s = (p * n)[:n]
elif kind in ("planted", "near"):
    out = ""
    while len(out) < n:
        line_ = word(rng.randint(1, max(1, (n - 2 * g) // 3)), "abc")
        parts = [line_, line_, line_]
        if kind == "near":
            at = rng.randrange(3)
            spot = rng.choice([0, len(line_) - 1])
            parts[at] = line_[:spot] + "d" + line_[spot + 1 :]
        out += parts[0] + word(g, "xy") + parts[1] + word(g, "xy") + parts[2]
    s = out[:n]
elif kind == "long":
    size = (n - 2 * g) // 3
    line_ = word(size)
    s = (line_ + "c" * g + line_ + "d" * g + line_ + "e" * n)[:n]
else:
    s = word(n, "abcdefghijklmnopqrstuvwxyz")
print(g)
print(s)
