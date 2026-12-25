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


R, C, t = line().split()
R, C, t = int(R), int(C), int(t)
need(1 <= R <= 200 and 1 <= C <= 200 and 0 <= t <= 10**18, "R, C or t out of range")
starts = 0
for i in range(R):
    s = line().strip()
    need(len(s) == C and set(s) <= set("#.*S"), "bad row")
    starts += s.count("S")
need(starts == 1, "exactly one S")

need(AT == len(DATA), "extra lines at the end")
