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


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "%d numbers from %s to %s" % (count, lo, hi))
    return row


for _ in range(t):
    n, q, big = ints(3, 1, 10 ** 12)
    need(2 <= n <= 2000 and q <= 200, "n or q is out of its limits")
    total += n * q
    N = ints(n, 1, 10 ** 9)
    need(max(N) >= 4 * min(N), "the largest size is at least 4 times the smallest")
    y = floats(n, 0.0001, 20)
    w = ints(n, 1, 20)
    powers = floats(q, 0.01, 3)
    need(all(x < z for x, z in zip(powers, powers[1:])), "powers rise")
    W, s = sum(w), min(N)
    my = sum(p * v for p, v in zip(w, y)) / W
    errors = [sum(p * (v - my) ** 2 for p, v in zip(w, y))]
    for b in powers:
        u = [(v / s) ** -b for v in N]
        mu = sum(p * v for p, v in zip(w, u)) / W
        a = sum(p * (v - mu) * (z - my) for p, v, z in zip(w, u, y)) / sum(p * (v - mu) ** 2 for p, v in zip(w, u))
        c = my - a * mu
        if c < 0:
            c, a = 0.0, sum(p * v * z for p, v, z in zip(w, u, y)) / sum(p * v * v for p, v in zip(w, u))
        if a <= 0:
            c, a = my, 0.0
        errors.append(sum(p * (z - c - a * v) ** 2 for p, v, z in zip(w, u, y)))
    low = min(errors)
    need(not any(1e-10 < e - low < 1e-8 for e in errors), "an error is too close to the smallest one")
need(total <= 400000, "the sum of n q is at most 400000")

need(AT == len(DATA), "extra lines at the end")
