# Args: seed n lo hi mode. Prints one test: "n", then n card numbers in lo..hi, sorted.
# Size note: the stated limits are n <= 4 * 10^5 and card numbers up to 10^9, but 4 * 10^5 numbers of
# 10 digits would be far over the 900 KB cap (and so would the output). So the tests with n = 4 * 10^5
# use 1-digit card numbers (2 bytes each with the space), the tests with n = 2 * 10^5 use at most
# 3 digits (hi <= 999), and the tests with numbers near 10^9 stop at 7 * 10^4 entries.
# mode:
#   rand     - uniform in lo..hi, sorted (many repeats when the range is small)
#   distinct - n different numbers, sorted: nothing is dropped
#   equal    - every entry is lo
#   pairs    - every number exactly 2 times: nothing is dropped
#   triples  - every number exactly 3 times: 1 of each is dropped
#   runs     - run lengths random in 1..6
#   mix      - runs of length 3+ followed by runs of length 2 (catches comparing with the input
#              2 places back after the front has been overwritten)
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)


def distinct_sorted(cnt):
    if hi - lo + 1 < cnt:
        raise SystemExit("range too small")
    return sorted(rng.sample(range(lo, hi + 1), cnt))


def from_lengths(lengths):
    vals = distinct_sorted(len(lengths))
    out = []
    for v, ln in zip(vals, lengths):
        out += [v] * ln
    return out[:n]


def lengths_until(pick):
    lens, tot = [], 0
    while tot < n:
        ln = pick(len(lens))
        lens.append(ln)
        tot += ln
    return lens


if mode == "rand":
    c = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "distinct":
    c = distinct_sorted(n)
elif mode == "equal":
    c = [lo] * n
elif mode == "pairs":
    c = from_lengths(lengths_until(lambda t: 2))
elif mode == "triples":
    c = from_lengths(lengths_until(lambda t: 3))
elif mode == "runs":
    c = from_lengths(lengths_until(lambda t: rng.randint(1, 6)))
elif mode == "mix":
    c = from_lengths(lengths_until(lambda t: rng.randint(3, 5) if t % 2 == 0 else 2))
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, c)) + "\n")
