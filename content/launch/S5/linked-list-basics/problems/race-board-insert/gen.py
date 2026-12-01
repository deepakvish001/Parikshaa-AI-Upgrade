# Args: seed t mmin mmax [mode]. Prints t boards; each has m = n + q runners in mmin..mmax (m >= 1),
# split into n already on the board and q >= 1 new runners. Bibs are distinct in a board, 1..10^6.
# Times are in hundredths of a second, 1000..3000.
# Modes: random (default: times from a narrow band, so ties are common),
#        wide (times from the whole range, few ties), ties (every time the same),
#        fastest (every new runner is faster than everybody: always the new head),
#        slowest (every new runner is the slowest so far: always the new tail),
#        empty (n = 0: the board starts empty), mix (each board picks one of the other modes).
# The sum of m over all boards must stay at most 2000.
import random
import sys

args = sys.stdin.readline().split()
seed, t, mmin, mmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "wide", "ties", "fastest", "slowest", "empty"]

lines = [str(t)]
total = 0
for _ in range(t):
    md = rng.choice(MODES) if mode == "mix" else mode
    m = rng.randint(mmin, mmax)
    total += m
    q = m if md == "empty" else rng.randint(1, m)
    n = m - q
    bibs = rng.sample(range(1, 10**6 + 1), m)
    if md == "ties":
        c = rng.randint(1000, 3000)
        times = [c] * m
    elif md == "wide":
        times = [rng.randint(1000, 3000) for _ in range(m)]
    else:
        lo = rng.randint(1000, 2990)
        times = [rng.randint(lo, lo + 10) for _ in range(m)]
    board = sorted(times[:n])
    new = times[n:]
    if md == "fastest":
        start = (board[0] if board else 3000) - 1
        new = [max(1000, start - k) for k in range(q)]
    elif md == "slowest":
        start = (board[-1] if board else 1000) + 1
        new = [min(3000, start + k) for k in range(q)]
    lines.append(f"{n} {q}")
    for k in range(n):
        lines.append(f"{bibs[k]} {board[k]}")
    for k in range(q):
        lines.append(f"{bibs[n + k]} {new[k]}")
assert total <= 2000, total
print("\n".join(lines))
