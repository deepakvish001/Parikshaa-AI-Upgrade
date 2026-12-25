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


n, q = ints(2, 1)
need(n <= 20000 and q <= 10000, "n or q is too large")
names = line().split(" ")
need(len(names) == n, "wrong number of names")
need(all(1 <= len(s) <= 8 and all(c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" for c in s) for s in names), "a name is wrong")
sorts = 0
shows = 0
for _ in range(q):
    part = line().split(" ")
    op = part[0]
    need(op in ("A", "S", "I", "B", "P", "W"), "unknown line")
    need(len(part) == (1 if op == "A" else 2 if op in ("S", "I") else 3), "wrong number of values")
    need(all(x.isdigit() and 1 <= int(x) <= n for x in part[1:]), "a number is out of range")
    sorts += op == "A"
    shows += op in ("S", "I")
need(sorts <= 10 and shows >= 1, "too many sorts or nothing to show")

need(AT == len(DATA), "extra lines at the end")
