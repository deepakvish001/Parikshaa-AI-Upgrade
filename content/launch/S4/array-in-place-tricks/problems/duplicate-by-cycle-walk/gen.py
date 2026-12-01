# Args: seed n k mode dpick. Prints one test: "n", then the n + 1 token numbers a[0..n], each in 1..n.
# Exactly 1 value d appears k >= 2 times; the other n + 1 - k numbers are distinct and differ from d.
# All stated limits fit: n = 1.4 * 10^5 with 6-digit numbers is about 870 KB.
# mode (where the copies go / the shape of the walk i -> a[i] from slot 0):
#   rand     - the k copies and the others in random order
#   late     - the others first, the k copies at the very end (the pair check reads almost everything)
#   early    - the k copies first, then the others
#   pathlong - k = 2; one long walk from slot 0 through every number, closing a short loop at the end
#              (long tail, loop of 1..4 numbers)
#   pathshort- k = 2; the walk closes back near its start (tail of 0..3 steps, a long loop)
#   pathmid  - k = 2; the loop closes in the middle of the walk
# dpick (which value repeats): rand, min (d = 1), max (d = n), small (d at most 9999, to keep
#   tests with very many copies under the 900 KB cap)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
dpick = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)

if mode.startswith("path"):
    # x[1..n] is a random order of 1..n; slot 0 -> x[1], slot x[i] -> x[i + 1], slot x[n] -> x[j].
    x = [0] + rng.sample(range(1, n + 1), n)
    if mode == "pathlong":
        j = rng.randint(max(1, n - 3), n)
    elif mode == "pathshort":
        j = rng.randint(1, min(n, 4))
    else:
        j = rng.randint(1, n)
    if dpick == "min":
        p = x.index(1)
        x[p], x[j] = x[j], x[p]
    elif dpick == "max":
        p = x.index(n)
        x[p], x[j] = x[j], x[p]
    a = [0] * (n + 1)
    a[0] = x[1]
    for i in range(1, n):
        a[x[i]] = x[i + 1]
    a[x[n]] = x[j]
else:
    if dpick == "min":
        d = 1
    elif dpick == "max":
        d = n
    elif dpick == "small":
        d = rng.randint(1, min(n, 9999))
    else:
        d = rng.randint(1, n)
    others = [v for v in range(1, n + 1) if v != d]
    rest = rng.sample(others, n + 1 - k)
    if mode == "late":
        a = rest + [d] * k
    elif mode == "early":
        a = [d] * k + rest
    else:
        a = rest + [d] * k
        rng.shuffle(a)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
