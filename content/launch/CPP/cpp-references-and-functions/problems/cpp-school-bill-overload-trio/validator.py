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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    part = line().split()
    need(len(part) >= 2 and part[0] in ("N", "P", "M", "K"), "bad sale")
    need(len(part) == (3 if part[0] == "P" else 2), "bad sale length")
    if part[0] == "K":
        need(part[1] in ("A", "B", "C"), "bad pack")
    elif part[0] == "M":
        v = float(part[1])
        need(0.25 <= v <= 100 and v * 4 == int(v * 4) and part[1] == f"{v:.2f}", "bad metres")
    else:
        need(all(p.isdigit() and 1 <= int(p) <= 100 for p in part[1:]), "bad number")

need(AT == len(DATA), "extra lines at the end")
