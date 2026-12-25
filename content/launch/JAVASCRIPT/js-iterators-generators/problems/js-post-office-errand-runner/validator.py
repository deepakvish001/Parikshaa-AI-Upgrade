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


(r,) = ints(1, 0, 1000)
seen = set()
for _ in range(r):
    k, v = ints(2, -1000, 2000)
    need(1 <= k <= 2000 and k not in seen and v <= 1000, "bad register line")
    seen.add(k)
(m,) = ints(1, 1, 500)
named = set()
total = 0
for i in range(1, m + 1):
    p = line().split()
    f, s = int(p[0]), int(p[1])
    need(0 <= f <= 2000, "bad f")
    total += s
    at = 2
    for _ in range(s):
        if p[at] == "stop":
            at += 1
            continue
        need(p[at] in ("add", "try", "call", "safe"), "bad step")
        x = int(p[at + 1])
        if p[at] in ("call", "safe"):
            need(i < x <= m and x not in named, "bad sub job")
            named.add(x)
        else:
            need(1 <= x <= 2000, "bad key")
        at += 2
    need(at == len(p), "extra words")
need(total <= 20000, "too many steps")

need(AT == len(DATA), "extra lines at the end")
