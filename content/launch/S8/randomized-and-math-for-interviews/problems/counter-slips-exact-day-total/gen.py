import random
import sys

# Args: seed kind a b
# kind: mix    = a bills with up to b rupee digits
#       long   = one bill of a nines and b bills of 0.01
#       last   = the long bill (a digits) comes after b small bills
#       paise  = a bills below one rupee, b = how many of them are 0.00 (in a hundred)
#       nines  = a equal bills of b nines and .99
#       around = a bills close to 2^63 paise (b unused)
#       float  = a bills with 15 to b rupee digits
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, a, b = A[1], A[2], A[3]
def money(length):
    whole = str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(length - 1))
    if rng.random() < 0.15:
        whole = "0"
    return whole + "." + "".join(rng.choice("0123456789") for _ in range(2))
if kind == "mix":
    print(a)
    for _ in range(a):
        print(money(rng.randint(1, b)))
elif kind == "last":
    print(b + 1)
    for _ in range(b):
        print(money(rng.randint(1, 3)))
    print("9" * a + ".99")
elif kind == "paise":
    print(a)
    for _ in range(a):
        print("0.00" if rng.randint(1, 100) <= b else "0.%02d" % rng.randint(90, 99))
elif kind == "nines":
    print(a)
    for _ in range(a):
        print("9" * b + ".99")
elif kind == "around":
    print(a)
    for _ in range(a):
        v = 2 ** 63 + rng.randint(-10 ** 6, 10 ** 6)
        print("%d.%02d" % (v // 100, v % 100))
elif kind == "float":
    print(a)
    for _ in range(a):
        print(money(rng.randint(15, b)))
elif kind == "long":
    print(b + 1)
    print("9" * a + ".99")
    for _ in range(b):
        print("0.01")
