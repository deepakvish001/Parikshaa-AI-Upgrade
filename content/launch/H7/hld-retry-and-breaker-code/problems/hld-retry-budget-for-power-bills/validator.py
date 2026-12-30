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


q = ints(1, 3, 5001)[0]
s = ints(3, 0, 1000)
need(1 <= s[0] <= 100 and s[1] <= 20 and s[2] >= 1, "percent, spare or window out of range")
paid, last, fails = set(), 0, 0
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 3 and w[0] in ("pay", "fail") and w[1].isdigit() and w[2].isalnum(), "pay or fail, a time and a name")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "pay":
        need(w[2] not in paid, "a name is used twice")
        paid.add(w[2])
    else:
        need(w[2] in paid, "a failure of an unknown payment")
        fails += 1
need(fails >= 1, "at least one fail")

need(AT == len(DATA), "extra lines at the end")
