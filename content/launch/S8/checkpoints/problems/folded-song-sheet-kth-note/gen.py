import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
letters = "abcdefg"


def small(depth, budget):
    parts = []
    for _ in range(rng.randint(1, budget)):
        if depth < 3 and rng.randint(1, 3) == 1:
            count = rng.choice([2, 2, 3, 4, 11, 12]) if depth == 0 else rng.choice([2, 3])
            parts.append(f"{count}({small(depth + 1, budget)})")
        else:
            parts.append(rng.choice(letters))
    return "".join(parts)


def expanded_length(sheet):
    totals = [0]
    counts = []
    number = 0
    for ch in sheet:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            counts.append(number)
            number = 0
            totals.append(0)
        elif ch == ")":
            inside = totals.pop()
            totals[-1] += inside * counts.pop()
        else:
            totals[-1] += 1
    return totals[0]


if kind == "small":
    sheet = small(0, A[2])
    size = expanded_length(sheet)
    k = rng.randint(1, size + 2)
elif kind == "flat":
    sheet = "".join(rng.choice(letters) for _ in range(99990))
    k = rng.randint(50000, 99990)
elif kind == "many":
    sheet = "".join(f"1000000000({rng.choice(letters)})" for _ in range(6000)) + "z"
    k = 6000 * 10**9 + A[2]
elif kind == "deep":
    depth = 20000
    sheet = "2(" * depth + "a" + "b)" * depth
    k = rng.randint(10**17, 10**18)
else:
    sheet = "999999999(" * 3 + "".join(rng.choice(letters) for _ in range(500)) + ")" * 3
    k = rng.randint(10**17, 10**18)
print(k)
print(sheet)
