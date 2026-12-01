# Args: seed q mode. Prints one test: "x q", then q lines "set i", "clear i" or "flip i".
# Size: q = 4 * 10^4 operations print 4 * 10^4 values of up to 19 digits, about 800 KB, which
# is why the statement stops q at 4 * 10^4.
# Modes:
#   random - x uniform in 0..2^63 - 1, operations and lamps uniform (lamps 0..62)
#   small  - x below 2^12 and lamps 0..11, so every value stays small
#   high   - lamps 31..62 only (breaks a 32-bit mask)
#   clear0 - x = 0 and mostly "clear" on lamps that are already off, some "set" and "clear"
#            pairs (breaks clear-by-XOR)
#   repeat - the same lamp again and again with every operation
#   fill   - start at 0 and set every lamp, then clear them all, then flip them all
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
ops = ["set", "clear", "flip"]
lines = []
if mode == "small":
    x = rng.randrange(1 << 12)
    lines = [f"{rng.choice(ops)} {rng.randint(0, 11)}" for _ in range(q)]
elif mode == "high":
    x = rng.randrange(1 << 63)
    lines = [f"{rng.choice(ops)} {rng.randint(31, 62)}" for _ in range(q)]
elif mode == "clear0":
    x = 0
    for _ in range(q):
        i = rng.randint(0, 62)
        lines.append(f"{rng.choice(['clear', 'clear', 'clear', 'set', 'flip'])} {i}")
elif mode == "repeat":
    x = rng.randrange(1 << 63)
    i = rng.randint(0, 62)
    lines = [f"{rng.choice(ops)} {i}" for _ in range(q)]
elif mode == "fill":
    x = 0
    k = 0
    while len(lines) < q:
        lines.append(f"{ops[(k // 63) % 3]} {k % 63}")
        k += 1
else:
    x = rng.randrange(1 << 63)
    lines = [f"{rng.choice(ops)} {rng.randint(0, 62)}" for _ in range(q)]
print(x, q)
print("\n".join(lines))
