# Args: seed n mode. Prints one test: "n", then the n card numbers on 1 line (shuffled).
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^9, but 2 * 10^5 numbers of 10 digits
# would be far over the 900 KB input cap. So the tests with n = 2 * 10^5 use 3-digit numbers (mode small),
# the long-chain tests stop at about 1.4 * 10^5 cards of up to 6 digits, and the tests with numbers near
# 10^9 stop at about 7 * 10^4 cards.
# mode:
#   rand     - n numbers uniform in 1..10^9 (almost no chains)
#   small    - n numbers uniform in 1..999 (many repeats, chains merge)
#   dense    - n numbers uniform in 1..(3n/2): many short chains with gaps of every size
#   runs     - chains of length 1..20 separated by 1, 2 or 3 missing numbers
#   gap2     - chains separated mostly by 2 missing numbers, a few by 1 (joining across a 2-gap is wrong)
#   dup      - chains where every number appears 1 to 3 times (repeats must not break a chain)
#   longrun  - 1 long chain of about 5n/7 numbers plus repeats of its own numbers
#   twin     - 2 long chains with exactly 1 missing number between them, plus far-away noise
#   big      - dense numbers in the last part of the range, up to exactly 10^9
#   startdup - the chain 1..L and n - L more copies of its first number 1
#   same     - every card has the same number
#   full     - exactly the numbers 1..n (1 chain of n: the largest answer, n + 1)
#   odd      - n different odd numbers 1, 3, 5, ...: every chain has 1 number, every gap 1 missing number
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
V = 10**9


def chains(miss_choices, max_len, start=1, repeat=False):
    out = []
    x = start
    while len(out) < n:
        length = rng.randint(1, max_len)
        for v in range(x, x + length):
            k = rng.randint(1, 3) if repeat else 1
            out.extend([v] * k)
        x += length + rng.choice(miss_choices)
    return out[:n]


if mode == "rand":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "small":
    a = [rng.randint(1, 999) for _ in range(n)]
elif mode == "dense":
    d = max(2, n * 3 // 2)
    a = [rng.randint(1, d) for _ in range(n)]
elif mode == "runs":
    a = chains([1, 2, 3], 20, rng.randint(1, 1000))
elif mode == "gap2":
    a = chains([2, 2, 2, 2, 2, 2, 2, 1], 12, rng.randint(1, 1000))
elif mode == "dup":
    a = chains([1, 2, 2, 3], 15, rng.randint(1, 1000), True)
elif mode == "longrun":
    length = max(1, n * 5 // 7)
    s = rng.randint(1, 10)
    a = list(range(s, s + length))
    a += [rng.randint(s, s + length - 1) for _ in range(n - length)]
elif mode == "twin":
    l1 = max(1, n * 2 // 5)
    l2 = max(1, n * 2 // 5 - 3)
    s = rng.randint(1, 100)
    a = list(range(s, s + l1)) + list(range(s + l1 + 1, s + l1 + 1 + l2))
    a = a[:n]
    while len(a) < n:
        a.append(rng.randint(s + l1 + l2 + 10, s + l1 + l2 + 10 + 3 * n))
elif mode == "big":
    d = max(2, n * 3 // 2)
    a = [rng.randint(V - d + 1, V) for _ in range(n)]
    a[0] = V
elif mode == "startdup":
    length = max(1, n // 2)
    a = list(range(1, length + 1)) + [1] * (n - length)
elif mode == "same":
    v = rng.randint(1, V)
    a = [v] * n
elif mode == "full":
    a = list(range(1, n + 1))
elif mode == "odd":
    a = list(range(1, 2 * n, 2))
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(a)
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
