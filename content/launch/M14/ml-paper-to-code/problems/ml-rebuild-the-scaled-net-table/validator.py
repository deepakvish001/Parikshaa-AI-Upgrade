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


def rounded(z, u, rule):
    if rule == 2:
        return (z + 100 * u - 1) // (100 * u) * u
    if rule == 3:
        return max(u, z // (100 * u) * u)
    v = max(u, (z + 50 * u) // (100 * u) * u)
    return v + u if rule == 1 and 1000 * v < 9 * z else v


def deep(z, rule):
    return (z + 99) // 100 if rule == 0 else max(1, (z + 50) // 100 if rule == 1 else z // 100)


def cost(net, w, d, side, wr, dr):
    c0, ch, classes, u, stages = net
    have = rounded(w * c0, u, wr)
    side = (side + 1) // 2
    params, work = 29 * have, 27 * have * side ** 2
    for k, s, e, c, r in stages:
        q = rounded(w * c, u, wr)
        for i in range(deep(d * r, dr)):
            h = e * have
            if e > 1:
                params, work = params + have * h + 2 * h, work + have * h * side ** 2
            if i == 0:
                side = (side + s - 1) // s
            params += k * k * h + 2 * h + h * q + 2 * q
            work += (k * k * h + h * q) * side ** 2
            have = q
    head = rounded(w * ch, u, wr)
    return params + have * head + 2 * head + head * classes + classes, work + have * head * side ** 2 + head * classes


t = ints(1, 1, 40)[0]
for _ in range(t):
    n, c0, ch, classes, u = ints(5, 1, 2000)
    need(n <= 8 and 8 <= c0 <= 400 and 8 <= ch and classes <= 1000 and u in (4, 8, 16), "the first line of a case")
    stages = []
    for _ in range(n):
        k, s, e, c, r = ints(5, 1, 400)
        need(k in (3, 5, 7) and s <= 2 and e <= 6 and c >= 8 and r <= 10, "a stage")
        stages.append((k, s, e, c, r))
    table = []
    for _ in range(ints(1, 1, 8)[0]):
        table.append(ints(5, 1, 10 ** 15))
        need(all(25 <= v <= 400 for v in table[-1][:2]) and 16 <= table[-1][2] <= 1000, "a printed row")
    for _ in range(ints(1, 1, 8)[0]):
        w, d, size = ints(3, 16, 1000)
        need(25 <= w <= 400 and 25 <= d <= 400, "an asked net")
    net = (c0, ch, classes, u, stages)
    good = sum(all(cost(net, w, d, R, a, b) == (p, f) for w, d, R, p, f in table) for a in range(4) for b in range(3))
    need(good == 1, "exactly one pair of rules gives the table")

need(AT == len(DATA), "extra lines at the end")
