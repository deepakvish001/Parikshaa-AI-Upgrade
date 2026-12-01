# Args: seed n mode [p]. Prints one test: "n", then the diary string of n letters G and B.
# mode:
#   rand   - each day is G with probability p percent (p defaults to 50)
#   allg   - every day is G (the answer is n)
#   allb   - every day is B (the answer is 0)
#   alt    - G B G B ...: every even-length stretch is a tie
#   valley - a long run of mostly bad days, then mostly good days: the best stretch has to start
#            right after the first time the balance reached some low value
#   tie    - pairs "GB" and "BG" in random order with a few extra B: lots of stretches with
#            exactly as many G as B, which a non-strict check would wrongly accept
#   peak   - mostly good days first, then mostly bad: the balance climbs above 1 early, so the
#            whole prefix is the answer for a long time
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
p = int(args[3]) if len(args) > 3 else 50
rng = random.Random(seed)


def pick(pct):
    return "G" if rng.randrange(100) < pct else "B"


if mode == "rand":
    s = [pick(p) for _ in range(n)]
elif mode == "allg":
    s = ["G"] * n
elif mode == "allb":
    s = ["B"] * n
elif mode == "alt":
    s = ["G" if i % 2 == 0 else "B" for i in range(n)]
elif mode == "valley":
    h = n // 2
    s = [pick(25) for _ in range(h)] + [pick(70) for _ in range(n - h)]
elif mode == "tie":
    s = []
    while len(s) < n:
        r = rng.randrange(10)
        if r == 0:
            s.append("B")
        else:
            s.extend(["G", "B"] if r % 2 else ["B", "G"])
    s = s[:n]
elif mode == "peak":
    h = n // 3
    s = [pick(70) for _ in range(h)] + [pick(35) for _ in range(n - h)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "".join(s) + "\n")
