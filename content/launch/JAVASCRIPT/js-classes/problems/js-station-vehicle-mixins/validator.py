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
need(q <= 2000, "q is too large")
n = 0
for _ in range(q):
    w = line().split()
    need(len(w) >= 2, "bad operation")
    if w[0] == "new":
        need(len(w) == 3 and w[1].isalpha() and w[1].islower() and len(w[1]) <= 6, "bad name")
        need(w[2] == "-" or (set(w[2]) <= set("FTD") and len(set(w[2])) == len(w[2])), "bad letters")
        n += 1
        continue
    need(w[0] in ("fuel", "sell", "late", "has", "show", "reset"), "bad operation")
    need(w[1].isdigit() and 1 <= int(w[1]) <= n, "no such vehicle")
    if w[0] in ("fuel", "sell", "late"):
        need(len(w) == 3 and w[2].isdigit() and 1 <= int(w[2]) <= 100, "bad number")
    else:
        need(len(w) == 2, "bad operation")

need(AT == len(DATA), "extra lines at the end")
