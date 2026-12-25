# Args: seed n mode [param]. Prints one test: "n" and the record of n characters, '1' (practised) or '0' (missed).
# mode:
#   rand     - each day is '1' with probability param / 100 (default 70)
#   ones     - every day '1' (the card must still strike out a day: answer n - 1)
#   zeros    - every day '0' (answer 0)
#   onezero  - all '1' except 1 '0' at a random day (param = 0: the first day, param = 1: the last day)
#   fewzero  - all '1' except param '0's at random days (long windows: the slow walk from every start is ~n^2)
#   blocks   - runs of '1' of length 1..param, each followed by 1 or 2 '0's
#   pairs    - runs of '1' split by single '0's, with 1 long pair of runs hidden in the middle
#   alt      - 1010... (every window with 1 zero is short)
#   tail     - short runs of '1' split by '00', then at the very end 2 long runs joined by 1 '0'
#   gaps     - runs of '1' of length param split by '00': runs on the 2 sides of a '00' cannot join
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
param = int(args[3]) if len(args) > 3 else None
rng = random.Random(seed)

if mode == "rand":
    p = (param if param is not None else 70) / 100
    s = ["1" if rng.random() < p else "0" for _ in range(n)]
elif mode == "ones":
    s = ["1"] * n
elif mode == "zeros":
    s = ["0"] * n
elif mode == "onezero":
    s = ["1"] * n
    pos = 0 if param == 0 else (n - 1 if param == 1 else rng.randrange(n))
    s[pos] = "0"
elif mode == "fewzero":
    s = ["1"] * n
    for pos in rng.sample(range(n), min(n, param or 3)):
        s[pos] = "0"
elif mode == "blocks":
    L = param or 10
    s = []
    while len(s) < n:
        s += ["1"] * rng.randint(1, L)
        s += ["0"] * rng.randint(1, 2)
    s = s[:n]
elif mode == "pairs":
    s = []
    while len(s) < n:
        s += ["1"] * rng.randint(1, 20) + ["0"]
    s = s[:n]
    # one long pair of runs joined by a single '0' in the middle
    m = n // 2
    a = min(m, n // 6)
    for i in range(m - a, min(n, m + a)):
        s[i] = "1"
    s[m] = "0"
    if m - a - 1 >= 0:
        s[m - a - 1] = "0"
    if m + a < n:
        s[m + a] = "0"
elif mode == "alt":
    s = ["1" if i % 2 == 0 else "0" for i in range(n)]
elif mode == "tail":
    s = []
    while len(s) < n:
        s += ["1"] * rng.randint(1, 20) + ["0", "0"]
    s = s[: n - 2001] + ["0", "0"] + ["1"] * 1000 + ["0"] + ["1"] * 998
elif mode == "gaps":
    s = []
    while len(s) < n:
        s += ["1"] * param + ["0", "0"]
    s = s[:n]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n{''.join(s)}\n")
