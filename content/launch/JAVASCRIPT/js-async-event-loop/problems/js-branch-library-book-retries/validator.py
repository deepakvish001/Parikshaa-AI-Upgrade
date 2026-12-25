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


q, tries, limit, gap = line().split()
q, tries, limit, gap = int(q), int(tries), int(limit), int(gap)
need(1 <= q <= 500, "q")
need(1 <= tries <= 6, "tries")
need(1 <= limit <= 1000, "limit")
need(0 <= gap <= 1000, "gap")
for _ in range(q):
    t = line().split()
    need(len(t) == 2 * tries, "pairs")
    for j in range(tries):
        need(t[2 * j] in ("ok", "busy", "gone", "never"), "how")
        need(0 <= int(t[2 * j + 1]) <= 2000, "d")

need(AT == len(DATA), "extra lines at the end")
