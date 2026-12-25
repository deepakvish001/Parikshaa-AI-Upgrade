import random
import sys

# Args: seed kind x y
# kind: any   = random numbers of x and y characters
#       nines = long nines
#       tiny  = both numbers are 0.000...0d, so the bill is 0.00
#       below = x characters "0.999..." times 1: every dropped digit is 9
#       whole = no decimal point at all
#       one   = whole number times a number with one decimal
#       zeros = round numbers ending in many zeros, with .00
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, x, y = A[1], A[2], A[3]
def number(digits, after):
    whole = digits - after
    head = "0" if whole == 0 else str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(whole - 1))
    if after == 0:
        return head
    return head + "." + "".join(rng.choice("0123456789") for _ in range(after))
for at, size in enumerate((x, y)):
    if kind == "tiny":
        print("0." + "0" * (size - 3) + str(rng.randint(1, 9)))
    elif kind == "below":
        print("0." + "9" * (size - 2) if at == 0 else "1")
    elif kind == "whole":
        print(number(size, 0))
    elif kind == "one":
        print(number(size, 0 if at == 0 else 1))
    elif kind == "zeros":
        print(str(rng.randint(1, 9)) + "0" * (size - 4) + ".00")
    elif kind == "nines":
        print("9" * (size - 3) + ".99" if size > 3 else "9")
    else:
        after = rng.randint(0, size - 1)
        if size + 1 > 1000:
            after = size // 3
        print(number(size, after))
