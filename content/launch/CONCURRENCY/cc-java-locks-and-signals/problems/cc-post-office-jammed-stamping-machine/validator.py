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


L, q = ints(2, 1, 1000)
need(q <= 40, "q too large")
for _ in range(q):
    p = line().split(" ")
    if len(p) >= 3 and p[-2] == "+":
        need(p[-1].isdigit() and 1 <= int(p[-1]) <= 1000, "bad rival")
        p = p[:-2]
    need(p[0] in ("S", "B") and all(x.isdigit() and str(int(x)) == x for x in p[1:]), "bad request")
    if p[0] == "S":
        need(len(p) == 2, "one weight")
        w = p[1:]
    else:
        need(len(p) >= 3 and 1 <= int(p[1]) <= 8 and len(p) == int(p[1]) + 2, "bad bag")
        w = p[2:]
    need(all(1 <= int(x) <= 1000 for x in w), "bad weight")

need(AT == len(DATA), "extra lines at the end")
