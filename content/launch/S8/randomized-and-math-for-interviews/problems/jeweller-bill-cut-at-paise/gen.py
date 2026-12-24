import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, x, y = A[1], A[2], A[3]
def number(digits, after):
    whole = digits - after
    head = "0" if whole == 0 else str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(whole - 1))
    if after == 0:
        return head
    return head + "." + "".join(rng.choice("0123456789") for _ in range(after))
for size in (x, y):
    if kind == "nines":
        print("9" * (size - 3) + ".99" if size > 3 else "9")
    else:
        after = rng.randint(0, size - 1)
        if size + 1 > 1000:
            after = size // 3
        print(number(size, after))
