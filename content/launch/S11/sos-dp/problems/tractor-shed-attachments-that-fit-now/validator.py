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


q, m = ints(2, 1)
need(q <= 60000 and m <= 16, "limits")
have = {}
asked = 0
for _ in range(q):
    sign, x = line().split()
    x = int(x)
    need(sign in ("+", "-", "?") and 0 <= x < (1 << m), "bad event")
    if sign == "+":
        have[x] = have.get(x, 0) + 1
    elif sign == "-":
        need(have.get(x, 0) > 0, "nothing to take away")
        have[x] -= 1
    else:
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
