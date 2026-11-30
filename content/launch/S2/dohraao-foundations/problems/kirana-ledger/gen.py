# Args: seed n [mode]. Prints one ledger of n entries "+ amount item" or "- amount item".
# Modes: random (default: half in, half out, amounts up to 10^6), allplus (no spending at all),
#        big (amounts near 10^9, mostly "+", so the balance passes 2^31), tie (several spends share the top amount),
#        bigplus (the largest "+" is bigger than every "-"), neg (mostly spending, a big negative balance).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
ITEMS = ["rice", "atta", "sugar", "oil", "dal", "salt", "tea", "soap", "milk", "ghee", "biscuits", "masala",
         "sales", "udhaar", "paneer", "eggs", "bread", "maggi", "besan", "jaggery", "rent", "bijli"]


def name():
    if rng.random() < 0.8:
        return rng.choice(ITEMS)
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 10)))


rows = []
for _ in range(n):
    if mode == "allplus":
        sign, amount = "+", rng.randint(1, 10**9)
    elif mode == "big":
        sign = "+" if rng.random() < 0.9 else "-"
        amount = rng.randint(9 * 10**8, 10**9)
    elif mode == "neg":
        sign = "-" if rng.random() < 0.9 else "+"
        amount = rng.randint(10**8, 10**9)
    elif mode == "tie":
        sign = rng.choice("+-")
        amount = rng.choice([5000, 5000, rng.randint(1, 4999)])
    elif mode == "bigplus":
        sign = rng.choice("+-")
        amount = rng.randint(1, 10**5) if sign == "-" else rng.randint(1, 10**6)
    else:
        sign, amount = rng.choice("+-"), rng.randint(1, 10**6)
    rows.append(f"{sign} {amount} {name()}")
if mode == "bigplus" and rows:
    rows[rng.randrange(n)] = f"+ {10**9} sales"
print(n)
print("\n".join(rows))
