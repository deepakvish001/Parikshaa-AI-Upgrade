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


s, q = ints(2, 1)
need(s <= 6 and q <= 1000, "s or q is too large")
for _ in range(q):
    t = line().split()
    need(len(t) >= 2 and t[0] in ("a", "u", "c", "s", "n"), "a line is wrong")
    need(len(t) == {"a": 4, "n": 2}.get(t[0], 3) and all(x.isdigit() for x in t[1:]), "a line is wrong")
    need(1 <= int(t[1]) <= s, "no such seat")
    need(t[0] == "n" or int(t[2]) in (1, 2), "no such book")
    need(t[0] != "a" or int(t[3]) <= 6, "too many runs")

need(AT == len(DATA), "extra lines at the end")
