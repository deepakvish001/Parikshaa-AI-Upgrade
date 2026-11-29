# Args: seed n lo hi [mode]. Prints one test: n items, prices in lo..hi.
# Modes: random (default), ties (prices from a few values, so the cheapest is shared),
#        lastcheap (the last item is the only cheapest), firstcheap (the first item is the only cheapest),
#        tielow (the lowest price is shared by a few items, none of them first or last),
#        same (every item has the same price), long (every name has 20 letters).
import random
import string
import sys

POOL = ["Atta", "Ghee", "Rice", "Sugar", "Dal", "Salt", "Chai", "Haldi", "Jeera", "Besan", "Poha", "Rava",
        "Maida", "Mirchi", "Soap", "Biscuit", "Namkeen", "Paneer", "Dahi", "Butter", "Bread", "Eggs", "Onion",
        "Aloo", "Tamatar", "Dhaniya", "Lauki", "Bhindi", "Agarbatti", "Diya", "Rangoli", "Mithai", "Kaju",
        "Badam", "Kishmish", "Elaichi", "Saunf", "Papad", "Achaar", "Tawa"]

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def name():
    if mode == "long":
        return "".join(rng.choice(string.ascii_letters) for _ in range(20))
    if rng.random() < 0.7:
        return rng.choice(POOL)
    k = rng.randint(1, 20)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


if mode == "ties":
    vals = [rng.randint(lo, hi) for _ in range(3)]
    price = [rng.choice(vals) for _ in range(n)]
elif mode == "same":
    v = rng.randint(lo, hi)
    price = [v] * n
elif mode == "lastcheap":
    price = [rng.randint(lo + 1, hi) for _ in range(n)]
    price[-1] = lo
elif mode == "firstcheap":
    price = [rng.randint(lo + 1, hi) for _ in range(n)]
    price[0] = lo
elif mode == "tielow":
    price = [rng.randint(lo + 1, hi) for _ in range(n)]
    for _ in range(max(2, n // 50)):
        price[rng.randint(1, n - 2)] = lo
else:
    price = [rng.randint(lo, hi) for _ in range(n)]
lines = [str(n)]
for p in price:
    lines.append(name() + " " + str(p))
print("\n".join(lines))
