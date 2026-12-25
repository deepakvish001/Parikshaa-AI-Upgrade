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


n, q = ints(2, 1, 10**5)
ints(n, 1, 100)
asked = False
for _ in range(q):
    parts = line().split()
    need(len(parts) in (3, 4) and all(p.isdigit() for p in parts), "bad message")
    v = [int(p) for p in parts]
    need(1 <= v[1] <= v[2] <= n, "bad range")
    if v[0] == 1:
        need(len(v) == 4 and 1 <= v[3] <= 1000, "bad order")
    else:
        need(v[0] == 2 and len(v) == 3, "bad question")
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
