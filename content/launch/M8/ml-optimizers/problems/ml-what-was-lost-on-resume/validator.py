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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    a = line().split()
    need(len(a) == 7, "seven settings")
    k, s, d = int(a[0]), int(a[1]), int(a[2])
    lr, b1, b2, eps = [float(x) for x in a[3:]]
    need(1 <= k <= 15000 and 1 <= s <= 5 and 1 <= d <= 2000, "k, s and d")
    need(0.001 <= lr <= 1 and 0 < b1 < 1 and 0 < b2 < 1 and 1e-8 <= eps <= 0.001, "the settings are in range")
    total += (k + s) * d
    need(total <= 60000, "at most 60000 gradients")
    rows = [[float(x) for x in line().split()] for _ in range(k + s + 1 + s)]
    need(all(len(r) == d and all(-100 <= x <= 100 for x in r) for r in rows), "d numbers a line, from -100 to 100")
    log = rows[k + s + 1:]
    m, v = [0.0] * d, [0.0] * d
    for g in rows[:k]:
        m = [b1 * p + (1 - b1) * x for p, x in zip(m, g)]
        v = [b2 * p + (1 - b2) * x * x for p, x in zip(v, g)]
    gaps = []
    for code in range(5):
        p1 = [0.0] * d if code in (1, 4) else m
        p2 = [0.0] * d if code in (2, 4) else v
        n = 0 if code in (3, 4) else k
        w, gap = rows[k + s], 0.0
        for i in range(s):
            g = rows[k + i]
            n += 1
            p1 = [b1 * p + (1 - b1) * x for p, x in zip(p1, g)]
            p2 = [b2 * p + (1 - b2) * x * x for p, x in zip(p2, g)]
            new = [p - lr * (q / (1 - b1 ** n)) / ((r / (1 - b2 ** n)) ** 0.5 + eps) for p, q, r in zip(w, p1, p2)]
            if code == 0 and i == 0:
                need(sum((p - q) ** 2 for p, q in zip(new, w)) ** 0.5 >= 0.0001, "the healthy step is not too short")
            w = new
            gap = max(gap, max(abs(p - q) for p, q in zip(w, log[i])))
        gaps.append(gap)
    gaps.sort()
    need(gaps[0] <= 0.000001 and gaps[1] >= 0.0001, "exactly one code fits the log")

need(AT == len(DATA), "extra lines at the end")
