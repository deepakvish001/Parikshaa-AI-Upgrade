# Args: seed q mode. Prints one test: q, then q questions "T hh:mm" or "C a".
# Modes:
#   mixed  - half time questions, half count questions, any time of day
#   times  - only time questions, any time of day
#   pm     - only time questions with hh from 12 to 23 (the 24-hour trap)
#   halves - only time questions with an odd minute, so most angles end in .5
#   counts - only count questions, angles from 0 to 180 in steps of 0.5
#   ends   - count questions for 0, 180 and their neighbours, and times on the hour
#   all    - every time of the day once, then every angle once (q must be 1801)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)


def angle_text(x):
    return str(x // 2) if x % 2 == 0 else f"{x // 2}.5"


def time_q(hlo=0, odd=False):
    m = rng.randrange(1, 60, 2) if odd else rng.randint(0, 59)
    return f"T {rng.randint(hlo, 23):02d}:{m:02d}"


lines = []
if mode == "all":
    lines = [f"T {h:02d}:{m:02d}" for h in range(24) for m in range(60)] + ["C " + angle_text(x) for x in range(361)]
    q = len(lines)
for _ in range(q if mode != "all" else 0):
    if mode == "times":
        lines.append(time_q())
    elif mode == "pm":
        lines.append(time_q(12))
    elif mode == "halves":
        lines.append(time_q(0, True))
    elif mode == "counts":
        lines.append("C " + angle_text(rng.randint(0, 360)))
    elif mode == "ends":
        if rng.random() < 0.5:
            lines.append("C " + angle_text(rng.choice([0, 1, 2, 358, 359, 360])))
        else:
            lines.append(f"T {rng.randint(0, 23):02d}:00")
    else:
        lines.append(time_q() if rng.random() < 0.5 else "C " + angle_text(rng.randint(0, 360)))
print(q)
print("\n".join(lines))
