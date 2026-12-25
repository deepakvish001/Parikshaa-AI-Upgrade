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


k, q = ints(2, 1)
need(k <= 50 and q <= 4000, "k or q is too large")
shows = 0
for _ in range(q):
    part = line().split()
    need(part[0] in ("S", "C", "P"), "unknown command")
    need(len(part) == (1 if part[0] == "P" else 2), "wrong number of words")
    if part[0] != "P":
        need(1 <= len(part[1]) <= 6 and part[1].isalpha() and part[1].islower(), "bad name")
    shows += part[0] == "P"
need(shows >= 1, "no print")

need(AT == len(DATA), "extra lines at the end")
