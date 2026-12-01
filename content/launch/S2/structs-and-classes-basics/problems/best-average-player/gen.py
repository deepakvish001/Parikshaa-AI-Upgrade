# Args: seed n total lo hi [mode]. Prints one test: n players, total scores in all (each player gets
# at least 1), every score in lo..hi.
# Modes: random (default), ties (some players repeat a template of scores several times, so their
#        averages are equal as fractions), close (every score is v or v + 1, so the averages differ
#        only after the point), big (player 0 has almost all the scores, near hi: its int sum overflows
#        and it is the best; the others have one score in 0..hi - hi / 50), half (every player has 8 scores, so many averages end in an exact .xx5),
#        long (every name has 20 letters).
import random
import string
import sys

POOL = ["Anmol", "Bhumi", "Charu", "Daksh", "Esha", "Farid", "Gita", "Hari", "Inder", "Juhi", "Keshav", "Lata",
        "Madhav", "Noor", "Omkar", "Parul", "Raghav", "Shalini", "Tushar", "Usha", "Vikram", "Yash", "Zoya",
        "Ankita", "Bharat", "Chandni", "Dinesh", "Garima", "Hitesh", "Jaya"]

args = sys.stdin.readline().split()
seed, n, total, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


def split(total, n):
    cuts = sorted(rng.sample(range(1, total), n - 1)) if n > 1 else []
    edges = [0] + cuts + [total]
    return [edges[i + 1] - edges[i] for i in range(n)]


players = []
if mode == "half":
    for _ in range(n):
        players.append([rng.randint(lo, hi) for _ in range(8)])
elif mode == "big":
    rest = n - 1
    players.append([rng.randint(hi - hi // 100, hi) for _ in range(total - rest)])
    for _ in range(rest):
        players.append([rng.randint(0, hi - hi // 50)])
elif mode == "ties":
    # tied players repeat one template (equal averages as fractions, different k);
    # the other players use scores no bigger than the smallest template score, so they are never better
    sizes = split(total, n)
    template = [rng.randint(lo, hi) for _ in range(rng.randint(1, 3))]
    for k in sizes:
        if rng.random() < 0.5 and k >= len(template):
            sc = template * (k // len(template))
            rng.shuffle(sc)
            players.append(sc)
        else:
            players.append([rng.randint(lo, min(template)) for _ in range(k)])
else:
    sizes = split(total, n)
    v = rng.randint(lo, max(lo, hi - 1))
    for k in sizes:
        if mode == "close":
            players.append([v + rng.randint(0, 1) for _ in range(k)])
        else:
            players.append([rng.randint(lo, hi) for _ in range(k)])
lines = [str(n)]
for sc in players:
    lines.append(name() + " " + str(len(sc)) + " " + " ".join(map(str, sc)))
print("\n".join(lines))
