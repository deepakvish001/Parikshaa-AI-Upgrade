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


w = line()
need(1 <= len(w) <= 10 and w.isascii() and w.isalpha(), "bad notice")
q = ints(1, 1, 200)[0]
made = 0
for _ in range(q):
    p = line().split(" ")
    if p[0] == "show":
        need(len(p) == 2 and p[1].isdigit() and int(p[1]) <= made, "bad show")
        continue
    need(len(p) == 3 and p[0] in ("up", "low", "add", "swap"), "bad command")
    if p[0] in ("up", "low"):
        need(p[1] == "-" and p[2] == "-", "dashes expected")
    elif p[0] == "add":
        need(1 <= len(p[1]) <= 10 and p[1].isalpha() and p[2] == "-", "bad word")
    else:
        need(len(p[1]) == 1 and len(p[2]) == 1 and p[1].isalpha() and p[2].isalpha(), "bad swap")
    made += 1

need(AT == len(DATA), "extra lines at the end")
