# Args: seed n maxt mode. Prints one test: n, then n lines "s e" with 0 <= s < e <= maxt.
# Size note: the statement allows n up to 5 * 10^4 and times up to 10^9. A line of 2 times up
# to 10^9 is 22 bytes, so the tests with n = 5 * 10^4 use maxt up to 10^5 (at most 13 bytes a
# line), and the tests with times up to 10^9 use n up to 3 * 10^4.
# Modes:
#   random - start uniform, length 1..maxt/8
#   wide   - length 1..maxt: long shows overlap a lot, few are chosen
#   unit   - length 1..3: many shows are chosen (a long output line)
#   touch  - a chain of shows that touch end to start, shuffled, plus random extras
#   same   - every show is the same slot: only id 1 is chosen
#   dupend - many shows share each end time, with different starts (the id tie rule)
#   longfirst - each block starts with 1 long show and 2 short ones inside it (beats "earliest start")
#   bridge - a touching chain of length-10 shows, each joint covered by a length-4 show (beats "shortest first")
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxt = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def rnd(maxlen):
    ln = rng.randint(1, max(1, min(maxlen, maxt)))
    s = rng.randint(0, maxt - ln)
    return (s, s + ln)


shows = []
if mode == "wide":
    shows = [rnd(maxt) for _ in range(n)]
elif mode == "unit":
    shows = [rnd(3) for _ in range(n)]
elif mode == "touch":
    m = max(1, n // 2)
    cuts = sorted(rng.sample(range(maxt + 1), min(m + 1, maxt + 1)))
    shows = [(cuts[j], cuts[j + 1]) for j in range(len(cuts) - 1)]
    while len(shows) < n:
        shows.append(rnd(max(2, maxt // 20)))
    shows = shows[:n]
    rng.shuffle(shows)
elif mode == "same":
    a = rng.randint(0, maxt - 1)
    b = rng.randint(a + 1, maxt)
    shows = [(a, b)] * n
elif mode == "dupend":
    ends = [rng.randint(1, maxt) for _ in range(max(1, n // 6))]
    for _ in range(n):
        e = rng.choice(ends)
        shows.append((rng.randint(max(0, e - max(1, maxt // 10)), e - 1), e))
elif mode == "longfirst":
    blk = max(30, maxt // max(1, n // 3))
    x = 0
    while len(shows) < n and x + 30 <= maxt:
        shows.append((x, x + blk - 1))
        shows.append((x + 2, x + 4))
        shows.append((x + 4, x + 6))
        x += blk
    while len(shows) < n:
        shows.append(rnd(3))
    shows = shows[:n]
    rng.shuffle(shows)
elif mode == "bridge":
    j = 0
    while len(shows) < n and 10 * j + 22 <= maxt:
        shows.append((10 * j, 10 * j + 10))
        shows.append((10 * j + 8, 10 * j + 12))
        j += 1
    while len(shows) < n:
        shows.append(rnd(maxt))
    shows = shows[:n]
    rng.shuffle(shows)
else:
    shows = [rnd(max(1, maxt // 8)) for _ in range(n)]
print(len(shows))
print("\n".join(f"{s} {e}" for s, e in shows))
