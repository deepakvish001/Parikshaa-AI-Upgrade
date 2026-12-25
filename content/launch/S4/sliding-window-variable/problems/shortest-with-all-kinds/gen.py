# Args: seed n k mode vmax. Prints one test: n, then the n sweet numbers of the stalls.
# k is how many different sweets to use (the generator may use fewer if n is small);
# sweet numbers are drawn from 1..vmax.
# Size note: the stated limits are n <= 10^5 and sweet numbers up to 10^9. A row of 10^5
# numbers of 10 digits would be about 1.1 MB, over the 900 KB input cap. So the tests with
# n = 10^5 use sweet numbers up to 10^5 (at most 6 digits), and the tests with numbers near
# 10^9 stop at n = 7 * 10^4.
# mode:
#   rand     - every stall sells one of the k sweets, chosen at random
#   lastonly - k - 1 sweets at random, and 1 more sweet sold only at the last stall
#              (the answer ends at stall n; a start-by-start walk goes to the end every time)
#   ends     - 1 sweet only at the first stall and 1 only at the last: the answer is the whole row
#   distinct - every stall sells a different sweet: the answer is the whole row
#   runs     - the sweets come in long runs of the same sweet
#   tie      - the same k sweets repeat in shuffled rounds: many shortest blocks of equal length
#   one      - every stall sells the same sweet
#   middle   - every sweet appears once, far apart, early in the row; near the middle all k sweets
#              stand next to each other: the first block that covers everything is not the answer

import random
import sys

args = sys.stdin.readline().split()
seed, n, k, mode, vmax = int(args[0]), int(args[1]), int(args[2]), args[3], int(args[4])
rng = random.Random(seed)


def pick(cnt):
    cnt = max(1, min(cnt, vmax))
    s = set()
    while len(s) < cnt:
        s.add(rng.randint(1, vmax))
    out = list(s)
    rng.shuffle(out)
    return out


if mode == "rand":
    kinds = pick(k)
    a = [rng.choice(kinds) for _ in range(n)]
elif mode == "lastonly":
    kinds = pick(k)
    last = kinds.pop()
    if not kinds:
        kinds = [last + 1 if last < vmax else last - 1]
    a = [rng.choice(kinds) for _ in range(n - 1)] + [last]
elif mode == "ends":
    kinds = pick(k)
    first, last = kinds.pop(), kinds.pop()
    a = [first] + [rng.choice(kinds) for _ in range(n - 2)] + [last]
elif mode == "distinct":
    a = pick(n)
elif mode == "runs":
    kinds = pick(k)
    a = []
    while len(a) < n:
        a += [rng.choice(kinds)] * rng.randint(1, max(1, n // (2 * len(kinds))))
    a = a[:n]
elif mode == "tie":
    kinds = pick(k)
    a = []
    while len(a) < n:
        r = kinds[:]
        rng.shuffle(r)
        a += r
    a = a[:n]
elif mode == "one":
    a = [rng.randint(1, vmax)] * n
elif mode == "middle":
    kinds = pick(k)
    filler = kinds[0]
    a = [filler] * n
    for i in range(1, len(kinds)):
        a[i * (n // 3) // len(kinds)] = kinds[i]
    block = kinds[:]
    rng.shuffle(block)
    at = n // 2
    a[at:at + len(block)] = block
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
