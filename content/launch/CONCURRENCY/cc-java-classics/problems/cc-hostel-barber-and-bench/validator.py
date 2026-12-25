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


k, q = ints(2, 1)
need(k <= 8 and q <= 40, "k or q is too large")
chair, bench, seen = False, 0, set()
for _ in range(q):
    p = line().split()
    if p == ["D"]:
        need(chair, "nobody in the chair")
        if bench:
            bench -= 1
        else:
            chair = False
    else:
        need(len(p) == 2 and p[0] == "C" and p[1].isdigit(), "unknown event")
        x = int(p[1])
        need(1 <= x <= 1000 and x not in seen, "bad id")
        seen.add(x)
        if not chair:
            chair = True
        elif bench < k:
            bench += 1

need(AT == len(DATA), "extra lines at the end")
