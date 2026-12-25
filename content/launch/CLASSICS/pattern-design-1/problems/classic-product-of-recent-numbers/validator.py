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


q = ints(1, 1, 10**5)[0]
run, total, asked = 1, 0, 0
for i in range(q):
    part = line().split()
    need(len(part) == 2 and part[0] in ("+", "?") and part[1].isdigit(), "a line is '+ x' or '? k'")
    v = int(part[1])
    if part[0] == "+":
        need(v <= 100, "x is at most 100")
        total += 1
        run = 1 if v == 0 else run * v
        need(run <= 2**31 - 1, "a product is too large")
    else:
        need(1 <= v <= total, "k must be between 1 and the throws so far")
        asked += 1
need(asked >= 1, "at least one question")

need(AT == len(DATA), "extra lines at the end")
