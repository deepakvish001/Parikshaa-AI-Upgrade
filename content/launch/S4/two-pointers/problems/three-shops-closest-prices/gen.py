# Args: seed n m p V mode. Prints one input: "n m p", then the 3 sorted price lists of shop 1, 2 and 3.
# V is the largest price used by the random modes (at most 10^9).
# Size note: the stated limits are n, m, p up to 10^5 and prices up to 10^9, but 3 * 10^5 prices of 10 digits
# would be about 3.3 MB, far over the 900 KB input cap. So the tests with a list of 10^5 prices use short
# prices (V up to 99999) and keep the other 2 lists smaller; the tests with prices near 10^9 stop at about
# 2.5 * 10^4 prices per list.
# mode:
#   rand   - every list: random prices in 1..V, sorted
#   tie    - many triples share the smallest gap: prices on a grid of step 10, with small shifts
#   equal  - all 3 lists share some prices: the smallest gap is 0 and it is reached many times
#   far    - shop 1 cheap, shop 2 middle, shop 3 dear: the best triple sits at the edges
#   late   - shop 1 has 1 high price, the others climb up to it slowly: the best triple comes after
#            shop 1 is already at its last price (catches stopping when any list reaches its end)
#   spread - shops 1 and 2 random in 1..V, shop 3 repeats only 3 different prices
#   top    - shop 1 all 1, shop 2 all V, shop 3 mixed: the largest gap
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, p, V = map(int, args[:5])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def rand_list(k, lo, hi):
    return sorted(rng.randint(lo, hi) for _ in range(k))


if mode == "rand":
    A, B, C = rand_list(n, 1, V), rand_list(m, 1, V), rand_list(p, 1, V)
elif mode == "tie":
    steps = max(1, V // 10)
    A = sorted(10 * rng.randint(1, steps) for _ in range(n))
    B = sorted(10 * rng.randint(1, steps) + rng.choice([0, 3]) for _ in range(m))
    C = sorted(10 * rng.randint(1, steps) + rng.choice([0, 3, 6]) for _ in range(p))
elif mode == "equal":
    A, B, C = rand_list(n, 1, V), rand_list(m, 1, V), rand_list(p, 1, V)
    # put 1 price of shop 1 into shops 2 and 3 as well, so the smallest gap is 0
    x = rng.choice(A)
    B[rng.randrange(m)] = x
    C[rng.randrange(p)] = x
    B.sort()
    C.sort()
elif mode == "far":
    third = max(3, V // 3)
    A = rand_list(n, 1, third)
    B = rand_list(m, third, 2 * third)
    C = rand_list(p, 2 * third, min(V, 3 * third))
elif mode == "late":
    top = V
    A = sorted([top] * n)
    B = rand_list(m, 1, top)
    C = rand_list(p, 1, top)
    B[-1] = top - rng.randint(0, 2)
    C[-1] = top - rng.randint(0, 2)
    B.sort()
    C.sort()
elif mode == "spread":
    A, B = rand_list(n, 1, V), rand_list(m, 1, V)
    pool = [rng.randint(1, V) for _ in range(3)]
    C = sorted(rng.choice(pool) for _ in range(p))
elif mode == "top":
    A = [1] * n
    B = [V] * m
    C = rand_list(p, 1, V)
else:
    raise SystemExit("unknown mode " + mode)

lines = [f"{n} {m} {p}", " ".join(map(str, A)), " ".join(map(str, B)), " ".join(map(str, C))]
sys.stdout.write("\n".join(lines) + "\n")
