import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    T, m = ints(2, 1, 2000)
    need(T >= 2 and m <= 500, "T from 2, m to 500")
    total += T * m
    rows = []
    for _ in range(2 * T + 1):
        row = [float(z) for z in line().split()]
        need(len(row) == m and all(abs(z) <= 100 for z in row), "m numbers up to 100")
        rows.append(row)
    W, G = rows[:T + 1], rows[T + 1:]
    need(any(G[0]) and W[0] != W[1], "the first gradient and the first move are not zero")
    D = [[b - a for a, b in zip(p, q)] for p, q in zip(W, W[1:])]
    gg = sum(z * z for r in G for z in r)
    oo = sum(z * z for r in D[:-1] for z in r)
    go = sum(a * b for r, q in zip(G[1:], D) for a, b in zip(r, q))
    need(gg * oo - go * go > 0.00001 * gg * oo, "the log must fix the pair clearly")
need(total <= 40000, "the sum of T * m is at most 40000")

need(AT == len(DATA), "extra lines at the end")
