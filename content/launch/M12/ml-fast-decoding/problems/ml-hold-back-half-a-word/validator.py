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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, m = ints(2, 1, 100000)
    need(m <= 5, "at most 5 stop strings")
    pieces = line().split()
    stops = line().split()
    need(len(pieces) == n and len(stops) == m, "n pieces and m stop strings")
    need(all(len(s) <= 20 for s in stops), "a stop string has at most 20 letters")
    total += sum(len(p) for p in pieces)
need(total <= 300000, "at most 300000 letters in all")

need(AT == len(DATA), "extra lines at the end")
