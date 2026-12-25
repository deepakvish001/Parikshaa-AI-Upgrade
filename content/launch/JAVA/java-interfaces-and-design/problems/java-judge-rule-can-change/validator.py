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
need(q <= 2000, "q is too large")
teams = 0
for _ in range(q):
    w = line().split()
    if len(w) == 2 and w[0] == "use":
        need(w[1] in ("sum", "drop", "top"), "a bad rule")
        continue
    need(len(w) >= 3 and w[0] == "team" and 1 <= int(w[1]) <= 10 and len(w) == 2 + int(w[1]), "a bad team")
    need(all(-1000 <= int(x) <= 1000 for x in w[2:]), "a point is out of range")
    teams += 1
need(teams >= 1, "no team")

need(AT == len(DATA), "extra lines at the end")
