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
need(q <= 40, "too many publishes")
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) >= 4, "short line")
    number, m = row[0], row[1]
    need(1 <= number <= 1000 and 1 <= m <= 60 and len(row) >= m + 4, "bad edition")
    need(all(0 <= c <= 10**9 for c in row[2:2 + m]), "bad count")
    k, act = row[2 + m], row[3 + m]
    need(act in (0, 1, 2), "bad act")
    need(k == 0 if act == 0 else 1 <= k <= m, "bad k")
    rest = row[4 + m:]
    if act == 2:
        need(len(rest) >= 2 and 1 <= rest[0] <= 1000 and 1 <= rest[1] <= 60 and len(rest) == rest[1] + 2, "bad rival")
        need(all(0 <= c <= 10**9 for c in rest[2:]), "bad rival count")
    else:
        need(not rest, "extra words")

need(AT == len(DATA), "extra lines at the end")
