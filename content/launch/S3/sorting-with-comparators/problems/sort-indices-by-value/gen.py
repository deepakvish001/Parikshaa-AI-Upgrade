# Args: seed n mode. Prints one test: n balances.
# Modes:
#   small   - balances -3..3, so many balances repeat (the brute checks these)
#   random  - balances -2 * 10^9..2 * 10^9
#   dup     - only 3 different balances, many ties (breaks a sort that ignores the account number)
#   extreme - only -2 * 10^9, 2 * 10^9 and values next to them (breaks a comparator that subtracts)
#   desc    - random balances, given from the highest to the lowest
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 2 * 10 ** 9


def balance():
    if mode == "small":
        return rng.randint(-3, 3)
    if mode == "dup":
        return rng.choice([-250, 0, 4000])
    if mode == "extreme":
        return rng.choice([-B, -B + 1, B - 1, B])
    return rng.randint(-B, B)


values = [balance() for _ in range(n)]
if mode == "desc":
    values.sort(reverse=True)
print(n)
print(" ".join(map(str, values)))
