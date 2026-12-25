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


q, limit = line().split()
q, limit = int(q), int(limit)
need(1 <= q <= 2000 and 1 <= limit <= 100000, "q or limit")
for _ in range(q):
    a = [int(x) for x in line().split()]
    need(1 <= a[0] <= 10 and len(a) == a[0] + 1, "k")
    need(all(-200000 <= x <= 200000 for x in a[1:]), "weight")

need(AT == len(DATA), "extra lines at the end")
