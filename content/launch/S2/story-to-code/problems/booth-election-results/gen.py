# Args: seed b m vmax [mode]. Prints one test.
# Modes: random (default), ties (votes 0..vmax with a tiny vmax, so many ties),
#        split (one candidate wins most booths by 1 vote, another wins a few booths by a lot),
#        big (every count is between vmax / 2 and vmax, so totals are huge), zeros (half the booths have no votes).
import random
import sys

args = sys.stdin.readline().split()
seed, b, m, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a_id = rng.randrange(m)
b_id = (a_id + 1 + rng.randrange(m - 1)) % m if m > 1 else a_id
lines = [f"{b} {m}"]
for _ in range(b):
    if mode == "split":
        low = max(0, vmax // 10 - 1)
        row = [rng.randint(0, low) for _ in range(m)]
        if rng.random() < 0.7:
            row[a_id] = max(row) + 1
        else:
            row[b_id] = vmax
    elif mode == "big":
        row = [rng.randint(vmax // 2, vmax) for _ in range(m)]
    elif mode == "zeros" and rng.random() < 0.5:
        row = [0] * m
    else:
        row = [rng.randint(0, vmax) for _ in range(m)]
    lines.append(" ".join(map(str, row)))
print("\n".join(lines))
