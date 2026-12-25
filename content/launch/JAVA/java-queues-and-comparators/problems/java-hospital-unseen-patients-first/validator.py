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
need(q <= 80000, "q is too large")
seen = set()
for _ in range(q):
    part = line().split()
    if part == ["call"]:
        continue
    need(len(part) == 4 and part[0] == "arrive", "bad command")
    need(part[1].isalpha() and part[1].islower() and len(part[1]) <= 6, "bad name")
    need(part[1] not in seen, "repeated name")
    seen.add(part[1])
    need(1 <= int(part[2]) <= 5, "bad danger")
    need(part[3] == "-" or 0 <= int(part[3]) <= 100000, "bad minute")

need(AT == len(DATA), "extra lines at the end")
