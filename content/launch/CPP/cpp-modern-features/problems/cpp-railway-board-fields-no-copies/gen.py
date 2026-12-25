import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
q = A[1]
L = A[2]
budget = 190000
def text(n):
    if kind == "bars": return "|" * n
    if kind == "pad": return "".join(rng.choice("_" * 12 + "|") for _ in range(n))
    if kind == "long": return "_" * (n // 3) + "a_b" * (n // 9) + "_" * (n // 3)
    if kind == "ends": return ("_x_|" * n)[:n - 1] + "|"
    alpha = rng.choice(["ab_|", "a_|", "abcXY09-__||"])
    return "".join(rng.choice(alpha) for _ in range(n))
out = [str(q)]
boards = []
used = 0
for i in range(q):
    c = rng.choice(["add", "show", "show", "same"]) if i else "add"
    if c == "add":
        n = rng.randint(1, L) if kind in ("mix", "pad") else L
        if used + n > budget: c = "show"
    if c == "add":
        used += n
        s = text(n) or "_"
        boards.append(s.count("|") + 1)
        out.append(f"add {s}")
        continue
    def pick():
        b = rng.randint(1, len(boards))
        return b, rng.randint(1, min(400, boards[b - 1] + 1))
    if c == "show":
        out.append("show %d %d" % pick())
    else:
        a = pick()
        b = a if rng.random() < 0.3 else pick()
        out.append("same %d %d %d %d" % (a + b))
print("\n".join(out))
