# Args: seed mode [digits]. Prints one whole number n with 1 <= n <= 10^9.
# mode 0: a random n with `digits` digits (1..9; 10 gives 10^9; 0 or missing: a random length 1..9).
# mode 1: an Armstrong number with `digits` digits (or any, if digits is 0 or there is none of that length).
# mode 2: an Armstrong number plus or minus 1 (a near miss), kept inside 1..10^9.
import random
import sys

ARMSTRONG = [1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474, 54748, 92727, 93084,
             548834, 1741725, 4210818, 9800817, 9926315, 24678050, 24678051, 88593477,
             146511208, 472335975, 534494836, 912985153]
args = sys.stdin.readline().split()
seed = int(args[0])
rng = random.Random(seed)
mode = int(args[1]) if len(args) > 1 else 0
d = int(args[2]) if len(args) > 2 else 0
if mode == 0:
    if d == 10:
        n = 10 ** 9
    else:
        if d == 0:
            d = rng.randint(1, 9)
        n = rng.randint(1 if d == 1 else 10 ** (d - 1), 10 ** d - 1)
else:
    pool = [a for a in ARMSTRONG if len(str(a)) == d] or ARMSTRONG
    n = rng.choice(pool)
    if mode == 2:
        n = n + rng.choice([-1, 1])
        if n < 1:
            n = 2
print(n)
