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
need(q <= 3000, "q is too large")
shape = {"Q": (3, 4), "P": (4, 2), "S": (2, 3)}
for _ in range(q):
    s = line().split()
    need(len(s) >= 1, "empty line")
    if s[0] in shape:
        need(len(s) == 4, "bad length")
        r, c = shape[s[0]]
        need(0 <= int(s[1]) < r and 0 <= int(s[2]) < c, "cell outside")
        if s[0] == "S":
            need(s[3].isalpha() and s[3].islower() and len(s[3]) <= 8, "bad word")
        else:
            need(0 <= int(s[3]) <= 1000000, "bad value")
    else:
        need(len(s) == 1 and s[0] in ("COST", "NEED", "CALL", "SPEND"), "bad command")

need(AT == len(DATA), "extra lines at the end")
