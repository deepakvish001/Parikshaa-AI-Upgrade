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


c, q = ints(2, 1, 2000)
need(c <= 100, "too many counters")
ints(c, 0, 1000)
for _ in range(q):
    p = line().split(" ")
    need(len(p) >= 4 and p[0].isdigit() and 1 <= int(p[0]) <= c, "bad counter")
    need(p[1] in ("now", "later"), "bad when")
    need(p[2] in ("sum", "pair", "bill", "none", "fail", "throw", "twice", "blank"), "bad job")
    need(p[3].isdigit() and int(p[3]) <= 5 and len(p) == 4 + int(p[3]), "bad k")
    need(int(p[3]) >= 1 or p[2] not in ("fail", "throw"), "no code")
    need(all(x.isdigit() and int(x) <= 1000 for x in p[4:]), "bad number")

need(AT == len(DATA), "extra lines at the end")
