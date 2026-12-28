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
    routes, n, m, steps = ints(4, 1, 5000)
    need(routes <= 2000 and m <= 60 and steps <= 200 and n >= 2 * m, "sizes within the limits and two full seasons")
    total += routes * (n + steps)
    need(total <= 60000, "the sum of routes * (n + steps) is at most 60000")
    row = line().split()
    need(len(row) == 3 and all(0 <= float(v) <= 1 for v in row), "three numbers from 0 to 1")
    al, be, ga = [float(v) for v in row]
    for _ in range(routes):
        y = ints(n, 1, 10000)
        l = sum(y[:m]) / m
        b = (sum(y[m:2 * m]) / m - l) / m
        S = [v / l for v in y[:m]]
        for k in range(m, n):
            p = l + b
            need(p >= 1, "level plus trend is at least 1")
            q = al * y[k] / S[k % m] + (1 - al) * p
            b = be * (q - l) + (1 - be) * b
            l = q
            S[k % m] = ga * y[k] / l + (1 - ga) * S[k % m]

need(AT == len(DATA), "extra lines at the end")
