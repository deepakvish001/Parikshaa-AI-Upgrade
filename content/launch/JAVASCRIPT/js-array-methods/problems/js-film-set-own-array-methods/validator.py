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


q = ints(1, 1, 300)[0]
total = 0
for _ in range(q):
    p = line().split(" ")
    need(p[0] in ("map", "filter", "first", "undef", "reduce"), "bad call")
    at = 1
    if p[0] == "reduce":
        need(0 <= int(p[1]) <= 1000, "bad init")
        at = 2
    size = int(p[at])
    need(0 <= size <= 100 and len(p) == at + 1 + size, "bad length")
    need(all(s == "_" or (s.isdigit() and int(s) <= 1000) for s in p[at + 1:]), "bad item")
    total += size
need(total <= 20000, "too long")

need(AT == len(DATA), "extra lines at the end")
