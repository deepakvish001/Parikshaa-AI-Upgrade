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


s, q = ints(2, 1)
need(s <= 8 and q <= 2000, "s or q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) == 4 and p[0] in ("sub", "unsub", "once", "relay", "pub") and p[1] in ("w", "n"), "bad operation")
    need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 10, "bad topic")
    if p[0] != "pub":
        need(1 <= int(p[3]) <= s, "bad stall")
    elif p[1] == "n":
        need(abs(int(p[3])) <= 1000000000, "bad number")
    else:
        need(p[3].isalpha() and p[3].islower() and len(p[3]) <= 10, "bad word")

need(AT == len(DATA), "extra lines at the end")
