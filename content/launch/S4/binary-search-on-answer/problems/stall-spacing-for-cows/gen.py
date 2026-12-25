# Args: seed n c vmode V. Prints one test: "n c", then the n stall positions (in shuffled order unless said).
# The stated limits fit: 5 * 10^4 positions of up to 10 digits are about 550 KB.
# c: the number of cows; 0 means c = n, and a c above n is cut to n.
# vmode (the stall positions, all in 0..V):
#   rand     - uniform in 0..V, repeats allowed
#   distinct - distinct, uniform in 0..V
#   even     - 0, s, 2s, ..., (n - 1)s with s = V // (n - 1), shuffled: the answer can be exactly hi
#   dup      - only 3 different marks: two cows often must share a mark (answer 0)
#   cluster  - 5 tight groups far apart
#   sorted   - rand, printed in increasing order
#   rev      - rand, printed in decreasing order
#   ends     - 0 and V, plus n - 2 random positions near the middle (the answer is large for c = 2, 3)
#   pigeon   - only c - 1 different marks, so 2 cows must share one: the answer is 0 (catches lo = 1)
#   skew     - almost all stalls packed near 0, a few spread up to V: range // (c - 1) is far above the answer
import random
import sys

args = sys.stdin.readline().split()
seed, n, c = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
V = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)
if c == 0 or c > n:
    c = n

if vmode in ("rand", "sorted", "rev"):
    x = [rng.randint(0, V) for _ in range(n)]
elif vmode == "distinct":
    x = rng.sample(range(V + 1), n)
elif vmode == "even":
    s = V // (n - 1)
    x = [i * s for i in range(n)]
elif vmode == "dup":
    marks = [rng.randint(0, V) for _ in range(3)]
    x = [rng.choice(marks) for _ in range(n)]
elif vmode == "cluster":
    centres = sorted(rng.sample(range(V + 1), 5))
    x = [min(V, max(0, rng.choice(centres) + rng.randint(-50, 50))) for _ in range(n)]
elif vmode == "ends":
    x = [0, V] + [rng.randint(V // 2 - V // 100, V // 2 + V // 100) for _ in range(n - 2)]
elif vmode == "pigeon":
    marks = rng.sample(range(V + 1), c - 1)
    x = marks + [rng.choice(marks) for _ in range(n - c + 1)]
elif vmode == "skew":
    far = max(1, c // 2)
    x = [rng.randint(0, V // 1000) for _ in range(n - far)] + [rng.randint(0, V) for _ in range(far)]
else:
    raise SystemExit("unknown vmode " + vmode)

if vmode == "sorted":
    x.sort()
elif vmode == "rev":
    x.sort(reverse=True)
else:
    rng.shuffle(x)
sys.stdout.write(f"{n} {c}\n" + " ".join(map(str, x)) + "\n")
