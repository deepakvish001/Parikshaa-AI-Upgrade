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
need(q <= 20000, "q is too large")
seen = set()
for _ in range(q):
    p = line().split()
    if p == ["send"]:
        continue
    need(len(p) == 5 and p[0] == "add", "bad command")
    x, pr, w = int(p[1]), int(p[3]), int(p[4])
    need(1 <= x <= 1000000000 and x not in seen, "bad id")
    seen.add(x)
    need(1 <= len(p[2]) <= 8 and p[2].isalpha() and p[2].islower(), "bad city")
    need(1 <= pr <= 5 and 1 <= w <= 100000, "bad priority or weight")

need(AT == len(DATA), "extra lines at the end")
