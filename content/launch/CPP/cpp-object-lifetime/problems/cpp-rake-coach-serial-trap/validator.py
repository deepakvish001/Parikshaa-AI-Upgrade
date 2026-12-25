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
need(q <= 50000, "q is too large")
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 1 and all(p.isdigit() for p in parts), "bad command")
    v = [int(p) for p in parts]
    need(1 <= v[0] <= 7, "bad kind")
    need(len(v) == {1: 2, 2: 4, 3: 2, 4: 1, 5: 2, 6: 1, 7: 2}[v[0]], "wrong length")
    if v[0] in (1, 2):
        need(1 <= v[1] <= 1000 and all(0 <= x <= 1000 for x in v[2:]), "bad seats")
    elif v[0] in (3, 5):
        need(v[1] <= 1000, "bad a")
    elif v[0] == 7:
        need(1 <= v[1] <= 50000, "bad i")

need(AT == len(DATA), "extra lines at the end")
