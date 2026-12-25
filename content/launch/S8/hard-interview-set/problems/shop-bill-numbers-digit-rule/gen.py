import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def lucky(k):
    while True:
        s = [rng.randint(1, 9)]
        while len(s) < 18:
            s.append(rng.choice([x for x in range(10) if x != s[-1]]))
        if sum(s) % k == 0:
            return int("".join(map(str, s)))


# mode: small/mid = brute-sized ranges; wide = large random range; full = up to about 10^18;
# precise = k 1, counts past 2^53; lengths = short lo and long hi; ends = lo and hi both lucky;
# repeat = hi (and lo) begin with two equal digits.
mode = A[1]
if mode == "precise":
    lo = rng.randint(1, 1000)
    hi = 10**18 - rng.randint(0, 10**6)
    k = 1
elif mode == "lengths":
    lo = rng.randint(1, 50)
    hi = rng.randint(10**12, 10**15)
    k = rng.randint(1, 4)
elif mode == "ends":
    k = rng.randint(2, 20)
    lo, hi = sorted([lucky(k), lucky(k)])
elif mode == "repeat":
    a, b = sorted(rng.sample(range(1, 10), 2))
    lo = int(str(a) * 2 + str(rng.randint(10**15, 10**16 - 1)))
    hi = int(str(b) * 2 + str(rng.randint(10**15, 10**16 - 1)))
    k = rng.randint(1, 4)
elif mode == "small":
    lo = rng.randint(1, 300)
    hi = lo + rng.randint(0, 1500)
    k = rng.randint(1, 12)
elif mode == "mid":
    lo = rng.randint(1, 10**5)
    hi = lo + rng.randint(1000, 30000)
    k = rng.randint(1, 45)
elif mode == "wide":
    lo = rng.randint(1, 10**6)
    hi = rng.randint(10**17, 10**18)
    k = rng.randint(1, 100)
else:
    lo, hi, k = rng.randint(1, 50), 10**18 - rng.randint(0, 1000), rng.choice([1, 2, 3, 5])
print(lo, hi, k)
