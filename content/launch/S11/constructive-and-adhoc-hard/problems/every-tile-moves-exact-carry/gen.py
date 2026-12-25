import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def limits(s):
    n = len(s)
    low = sum(1 for t in range(n) if s[t] == "+" or (t + 1 < n and s[t + 1] == "-"))
    plus, minus, high = 0, s.count("-"), 0
    for ch in s:
        if ch == "+":
            plus += 1
        else:
            minus -= 1
        high += min(plus, minus)
    return 2 * low, 2 * high


def near(s):
    low, high = limits(s)
    return max(0, rng.choice([low - 2, low, low, low + 2, low + 1, high - 2, high, high + 2, high - 1, (low + high) // 4 * 2, 2 * rng.randint(low // 2, max(low // 2, high // 2))]))


def plan(n, style):
    if style == "block":
        half = n // 2
        s = "+" * half + "-" * (n - half)
    elif style == "alt":
        s = ("+-" * n)[:n]
    elif style == "hills":
        s = ""
        while len(s) < n:
            s += "+" * rng.randint(1, 30) + "-" * rng.randint(1, 30)
        s = s[:n]
    elif style == "steps":
        s = ("++-" * n)[:n // 2] + ("+--" * n)[:n - n // 2]
    else:
        s = "".join(rng.choice("+-") for _ in range(n))
    if n >= 2 and rng.random() < 0.92:
        s = "+" + s[1:-1] + "-"
    return s


if kind == "all":
    for n in A[2:]:
        for code in range(2**n):
            s = "".join("+-"[code >> i & 1] for i in range(n))
            if s[0] == "+" and s[-1] == "-":
                low, high = limits(s)
                cases += [(s, S) for S in range(max(0, low - 2), high + 3)]
            else:
                cases.append((s, n))
elif kind == "mix":
    for _ in range(A[2]):
        s = plan(rng.randint(1, 8), rng.choice(["random", "random", "alt", "block", "steps"]))
        cases.append((s, near(s)))
elif kind == "many":
    left = 10**5
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(2, A[2]))
        s = plan(n, rng.choice(["random", "hills", "block", "alt", "steps"]))
        cases.append((s, near(s)))
        left -= n
elif kind == "one":
    n, style, where = A[2], A[3], A[4]
    s = plan(n, style)
    s = "+" + s[1:-1] + "-"
    low, high = limits(s)
    S = {"low": low, "under": low - 2, "high": high, "less": high - 2, "over": high + 2, "odd": high - 1, "mid": (low + high) // 4 * 2, "near": low + (high - low) // 14 * 2}[where]
    cases = [(s, max(0, S))]
print(len(cases))
for s, S in cases:
    print(s, S)
