# Args: seed m q smode kmode dmode. Prints one input: "m q", the string, q lines of k, the dock.
#   smode - "rand": any letters; "zero": as many U as D and R as L, so 1 pass ends back home;
#           "drift": mostly R and U, a big shift per pass; "line": only R and L, more R than L;
#           "vert": only U and D, more D than U (a shift with dx = 0)
#   kmode - "small": k in 0..3m; "big": k of any size up to 10^18 (a random number of digits);
#           "top": k in the last 10^6 values up to 10^18, 10^18 itself first; "mix": all of these
#   dmode - "hit": a cell the robot really reaches within its first 50 passes; "far": a cell it
#           reaches after many passes (coordinates still within 10^12); "behind": a prefix cell
#           moved back by a few passes, against the drift; "miss": a random cell within 2m + 5 of
#           home; "farmiss": a random cell anywhere within 10^12; "origin": (0, 0)
import random
import sys

args = sys.stdin.readline().split()
seed, m, q = int(args[0]), int(args[1]), int(args[2])
smode, kmode, dmode = args[3], args[4], args[5]
rng = random.Random(seed)
assert 1 <= m <= 100000 and 1 <= q <= 20000
LIM = 10**12
KMAX = 10**18

if smode == "rand":
    s = [rng.choice("UDLR") for _ in range(m)]
elif smode == "zero":
    s = []
    while len(s) + 2 <= m:
        s += rng.choice((["U", "D"], ["R", "L"]))
    if len(s) < m:
        s.append(rng.choice("UDLR"))
    rng.shuffle(s)
elif smode == "drift":
    s = [rng.choice("RRRRUUUDL") for _ in range(m)]
elif smode == "line":
    s = [rng.choice("RRRL") for _ in range(m)]
    if s.count("R") <= s.count("L"):
        s[0] = "R"
else:
    s = [rng.choice("UDDD") for _ in range(m)]
    if s.count("D") <= s.count("U"):
        s[0] = "D"
s = "".join(s)

px = [0] * (m + 1)
py = [0] * (m + 1)
for i, c in enumerate(s):
    px[i + 1] = px[i] + (c == "R") - (c == "L")
    py[i + 1] = py[i] + (c == "U") - (c == "D")
dx, dy = px[m], py[m]


def at(t):
    j, i = divmod(t, m)
    return px[i] + j * dx, py[i] + j * dy


def one_k(mode):
    if mode == "small":
        return rng.randint(0, 3 * m)
    if mode == "big":
        return rng.randint(0, 10 ** rng.randint(1, 18))
    return KMAX - rng.randint(0, 10**6)


ks = []
for idx in range(q):
    mode = kmode if kmode != "mix" else rng.choice(("small", "big", "top"))
    k = KMAX if (mode == "top" and idx == 0) else one_k(mode)
    ks.append(k)

if dmode == "hit":
    tx, ty = at(rng.randint(0, 50 * m))
elif dmode == "far":
    step = max(abs(dx), abs(dy))
    jmax = (LIM - m) // step if step else 0
    j = rng.randint(max(0, jmax - 1000), jmax) if jmax else 0
    tx, ty = at(j * m + rng.randint(0, m - 1))
elif dmode == "behind":
    i = rng.randint(0, m - 1)
    j = rng.randint(1, 5)
    tx, ty = px[i] - j * dx, py[i] - j * dy
elif dmode == "miss":
    tx, ty = rng.randint(-2 * m - 5, 2 * m + 5), rng.randint(-2 * m - 5, 2 * m + 5)
elif dmode == "farmiss":
    tx, ty = rng.randint(-LIM, LIM), rng.randint(-LIM, LIM)
else:
    tx, ty = 0, 0
tx = max(-LIM, min(LIM, tx))
ty = max(-LIM, min(LIM, ty))

lines = [f"{m} {q}", s] + [str(k) for k in ks] + [f"{tx} {ty}"]
sys.stdout.write("\n".join(lines) + "\n")
