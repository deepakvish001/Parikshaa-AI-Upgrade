# Args: seed n [mode]. Prints one balanced string of length about n (made even).
# Modes: random (a random walk that keeps going up and down), deep (one long nest, n/2 deep,
#        with a few empty boxes beside it), comb (a deep nest with an empty box at every level),
#        flat (only empty boxes side by side), bushy (many short nests side by side),
#        modzero (boxes whose inside is exactly 1000000007, so 0 after the remainder but not empty),
#        leaves (one nest about n/4 deep with about n/4 empty boxes at the bottom: recomputing the
#        power of two box by box for every empty box is too slow).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
n -= n % 2
n = max(2, n)


def walk(m, up):
    # a random balanced string of length m (even); `up` is the chance to open while allowed
    out, depth, opened = [], 0, 0
    while len(out) < m:
        left = m - len(out)
        can_open = opened < m // 2
        must_close = depth == left
        if depth > 0 and (must_close or not can_open or rng.random() >= up):
            out.append(")")
            depth -= 1
        else:
            out.append("(")
            depth += 1
            opened += 1
    return "".join(out)


if mode == "deep":
    k = n // 2 - 2
    s = "()" + "(" * k + ")" * k + "()"
    s = s[:n] if len(s) > n else s
elif mode == "comb":
    k = n // 4
    s = "(()" * k + ")" * k
elif mode == "flat":
    s = "()" * (n // 2)
elif mode == "bushy":
    parts, total = [], 0
    while total < n:
        d = min(rng.randint(1, 6), (n - total) // 2)
        parts.append(walk(2 * d, 0.6))
        total += 2 * d
    s = "".join(parts)
elif mode == "modzero":
    MOD = 1_000_000_007
    inside = "".join("(" * (b + 1) + ")" * (b + 1) for b in range(MOD.bit_length()) if MOD >> b & 1)
    unit = "(" + inside + ")"
    m = n // len(unit)
    s = unit * m + "()" * ((n - m * len(unit)) // 2)
elif mode == "leaves":
    d = n // 4
    s = "(" * d + "()" * ((n - 2 * d) // 2) + ")" * d
else:
    s = walk(n, 0.55)
print(s)
