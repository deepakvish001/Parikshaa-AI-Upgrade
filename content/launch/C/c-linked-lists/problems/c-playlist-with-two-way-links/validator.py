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


q = ints(1, 1, 30000)[0]
live = set()
used = set()
for _ in range(q):
    p = line().split()
    need(len(p) >= 1 and p[0] in ("A", "D", "M", "P"), "bad operation")
    need(len(p) == {"A": 3, "D": 2, "M": 3, "P": 1}[p[0]], "bad length")
    v = [int(t) for t in p[1:]]
    if p[0] == "A":
        need(1 <= v[0] <= 30000 and v[0] not in used and (v[1] == 0 or v[1] in live), "bad add")
        live.add(v[0])
        used.add(v[0])
    elif p[0] == "D":
        need(v[0] in live, "bad drop")
        live.remove(v[0])
    elif p[0] == "M":
        need(v[0] in live and (v[1] == 0 or v[1] in live), "bad move")

need(AT == len(DATA), "extra lines at the end")
