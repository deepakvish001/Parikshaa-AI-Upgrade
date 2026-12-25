import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def solve_count(s):
    best = {}
    level = {("", 0, 0)}
    for ch in s:
        nxt = set()
        for text, depth, gone in level:
            if ch in "()":
                nxt.add((text, depth, gone + 1))
            if ch == "(":
                nxt.add((text + ch, depth + 1, gone))
            elif ch == ")":
                if depth:
                    nxt.add((text + ch, depth - 1, gone))
            else:
                nxt.add((text + ch, depth, gone))
        low = {}
        for text, depth, gone in nxt:
            if gone < low.get((text, depth), 99):
                low[(text, depth)] = gone
        level = {(t, d, g) for (t, d), g in low.items()}
        if len(level) > 20000:
            return 10**9
    ends = [(g, t) for t, d, g in level if d == 0]
    least = min(g for g, _ in ends)
    return sum(1 for g, _ in ends if g == least)


def letter():
    return rng.choice("abrsw")


def make():
    if kind == "small":
        n = rng.randint(2, 12)
        s = [rng.choice("(()))a") for _ in range(n)]
        s[rng.randrange(n)] = letter()
        return "".join(s)
    if kind == "runs":
        s = letter()
        while len(s) < rng.randint(6, 13):
            s += rng.choice(["((", "))", "(", ")", "(((", "x"])
        return s
    if kind == "back":
        return ")" * rng.randint(1, 4) + letter() + "".join(rng.choice("()b") for _ in range(rng.randint(2, 6))) + "(" * rng.randint(1, 3)
    if kind == "good":
        s = letter()
        for _ in range(rng.randint(2, 5)):
            s = rng.choice(["(" + s + ")", s + "()", "(" + letter() + ")" + s])
        return s
    if kind == "mixed":
        n = int(A[2])
        s = [rng.choice("(())ab") for _ in range(n)]
        s[rng.randrange(n)] = letter()
        return "".join(s)
    if kind == "groups":
        g = int(A[2])
        return "".join(rng.choice(["(a(b)", "(c)d)", "((e)", "(f))", "g"]) for _ in range(g))[:40] + "k"
    if kind == "wall":
        shut = int(A[2])
        opened = int(A[3])
        mid = "".join(letter() for _ in range(40 - shut - opened))
        return ")" * shut + mid + "(" * opened
    if kind == "comb":
        half = int(A[2])
        left = list(")" * half)
        right = list("(" * half)
        for _ in range((40 - 2 * half) // 2):
            left.insert(rng.randrange(len(left) + 1), letter())
            right.insert(rng.randrange(len(right) + 1), letter())
        return "".join(left + right)
    raise ValueError(kind)


while True:
    s = make()
    if not any(c.isalpha() for c in s) or len(s) > 40:
        continue
    if kind in ("wall", "comb") or solve_count(s) <= 4000:
        break
print(s)
