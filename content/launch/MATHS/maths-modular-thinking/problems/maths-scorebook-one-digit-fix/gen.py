import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

length, kind = A[1], A[2]
digits = "0123456789"
if kind == "multiple":
    size = min(length, 15)
    x = 11 * rng.randint(10 ** (size - 1) // 11 + 1, (10 ** size - 1) // 11) if size > 1 else 0
    code = str(x) if size > 1 else str(rng.randint(1, 9))
    if length > size:
        code = (code * (length // len(code) + 1))[:length]
elif kind == "zeros":
    code = str(rng.randint(1, 9)) + "".join(rng.choice("000001") for _ in range(length - 1))
elif kind == "nines":
    code = str(rng.randint(1, 9)) + "".join(rng.choice("0099") for _ in range(length - 1))
elif kind == "pairs":
    code = "".join(rng.choice("123456789") * 2 for _ in range(length // 2 + 1))[:length]
    at = rng.randrange(length)
    code = code[:at] + str(rng.randint(1, 9)) + code[at + 1:]
else:
    code = str(rng.randint(1, 9)) + "".join(rng.choice(digits) for _ in range(length - 1))
print(code)
