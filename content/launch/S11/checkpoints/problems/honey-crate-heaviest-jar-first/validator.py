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
have = {}
asked = 0
for _ in range(q):
    a, b = ints(2, 1, 10**10)
    need(a in (1, 2, 3), "type must be 1, 2 or 3")
    if a == 3:
        asked += 1
        continue
    need(b <= 10**5, "weight too large")
    if a == 1:
        have[b] = have.get(b, 0) + 1
    else:
        need(have.get(b, 0) > 0, "removing a jar that is not there")
        have[b] -= 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
