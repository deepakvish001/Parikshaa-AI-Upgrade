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


def mid(v):
    v = sorted(v)
    h = len(v) // 2
    return v[h] if len(v) % 2 else (v[h - 1] + v[h]) / 2


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 2, "n and limit")
    n, limit = int(head[0]), float(head[1])
    need(1 <= n <= 50000 and 0.5 <= limit <= 10, "n from 1 to 50000, limit from 0.5 to 10")
    total += n
    need(total <= 100000, "the sum of n is at most 100000")
    xs = ints(n, 0, 100000)
    mu = sum(xs) / n
    sd = (sum((x - mu) ** 2 for x in xs) / n) ** 0.5
    c = mid(xs)
    d = mid([abs(x - c) for x in xs])
    for x in set(xs):
        need(sd == 0 or abs(abs(x - mu) / sd - limit) > 0.000001, "a score of alarm A is too close to the limit")
        need(d == 0 or abs(0.6745 * abs(x - c) / d - limit) > 0.000001, "a score of alarm B is too close to the limit")

need(AT == len(DATA), "extra lines at the end")
