# Args: seed c0 q [mode]. Prints one test: a ring that starts with c0 slots and q commands.
# Modes: random (default), wrap (pops keep front moving, so growths happen after a wrap),
#        grow (mostly pushes: many growths), drain (pops often find the ring empty), saw (fill, empty, fill...).
import random
import sys

args = sys.stdin.readline().split()
seed, c0, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = [f"{c0} {q}"]
count = 0
phase_push = True
for i in range(q):
    if mode == "random":
        push = rng.random() < 0.6
    elif mode == "wrap":
        push = rng.random() < 0.55
    elif mode == "grow":
        push = rng.random() < 0.85
    elif mode == "drain":
        push = rng.random() < 0.4
    else:  # saw
        if count == 0:
            phase_push = True
        elif rng.random() < 0.05:
            phase_push = not phase_push
        push = phase_push
    if push:
        lines.append(f"P {rng.randint(1, 999)}")
        count += 1
    else:
        lines.append("O")
        count = max(0, count - 1)
print("\n".join(lines))
