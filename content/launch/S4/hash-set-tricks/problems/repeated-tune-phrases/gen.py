# Args: seed n L mode. Prints one test: "n L", then the tune: n letters from S, R, G, M.
# Every test fits easily: 2 * 10^5 letters are about 200 KB.
# mode:
#   rand   - every note uniform from S R G M
#   two    - only S and R: far more repeats for the same L
#   period - a random block of 1..2L notes repeated, with about 1 note in 50 changed
#   plant  - random notes with a few planted phrases of length L copied in many times
#   same   - every note is the same letter (1 phrase, overlapping with itself)
#   double - a random half, then the same half again: almost every phrase of the half is
#            sung exactly twice (the largest answers)
#   tail16 - random notes plus phrase pairs that share their last 16 notes but differ before
#            (L > 16 only): equal keys if only the last 16 notes are kept
import random
import sys

args = sys.stdin.readline().split()
seed, n, L = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
NOTES = "SRGM"


def rnd(k, alpha=NOTES):
    return [rng.choice(alpha) for _ in range(k)]


if mode == "rand":
    s = rnd(n)
elif mode == "two":
    s = rnd(n, "SR")
elif mode == "period":
    p = rng.randint(1, max(1, 2 * L))
    block = rnd(p)
    s = [block[i % p] for i in range(n)]
    for i in range(n):
        if rng.random() < 0.02:
            s[i] = rng.choice(NOTES)
elif mode == "plant":
    s = rnd(n)
    phrases = [rnd(L) for _ in range(rng.randint(1, 5))]
    for _ in range(max(1, n // (4 * L))):
        ph = rng.choice(phrases)
        if n >= L:
            at = rng.randint(0, n - L)
            s[at:at + L] = ph
elif mode == "same":
    s = [rng.choice(NOTES)] * n
elif mode == "double":
    half = rnd(n // 2)
    s = half + half + rnd(n - 2 * (n // 2))
elif mode == "tail16":
    s = rnd(n)
    k = max(1, n // (8 * L))
    for _ in range(k):
        tail = rnd(16)
        for _ in range(2):
            ph = rnd(L - 16) + tail
            at = rng.randint(0, n - L)
            s[at:at + L] = ph
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {L}\n" + "".join(s) + "\n")
