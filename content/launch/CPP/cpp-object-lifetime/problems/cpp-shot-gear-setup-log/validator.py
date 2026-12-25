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


q = ints(1, 1)[0]
need(q <= 60000, "q is too large")
big = 0
for _ in range(q):
    a = ints(None, 1, 999) if False else None
    parts = line().split()
    need(1 <= len(parts) <= 3 and all(p.isdigit() for p in parts), "bad command")
    v = [int(p) for p in parts]
    need(1 <= v[0] <= 6, "bad kind")
    need(len(v) == (1 if v[0] == 6 else 3 if v[0] == 4 else 2), "wrong length")
    need(all(1 <= x <= 999 for x in v[1:]), "bad id")
    big += v[0] <= 4
need(big <= 12000, "too many shots")

need(AT == len(DATA), "extra lines at the end")
