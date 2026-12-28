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
sm = sw = 0
for _ in range(t):
    m, w, q, n, line_ = ints(5, 1, 60000)
    need(q <= w and n <= 13 and line_ <= 100, "q, n or line out of range")
    sm += m
    sw += w
    ints(m, 0, 99999)
    page = ints(m, 0, m - 1)
    need(all(a <= b for a, b in zip(page, page[1:])), "pages never fall")
    ints(w, 0, 99999)
    owner = ints(w, 0, q - 1)
    need(owner[0] == 0 and owner[-1] == q - 1 and all(b - a in (0, 1) for a, b in zip(owner, owner[1:])), "owner grows by 0 or 1")
    ints(q, 0, 1)
need(sm <= 60000 and sw <= 20000, "too many words in all")

need(AT == len(DATA), "extra lines at the end")
