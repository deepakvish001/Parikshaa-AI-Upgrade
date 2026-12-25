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


n, m, q = ints(3, 1, 70000)
need(2 <= n <= 50001 and m <= 50000, "n is 2 to 50001 and m at most 50000")
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a road joins two different crossings")
    pair = (min(a, b), max(a, b))
    need(pair not in seen, "no two roads join the same pair")
    seen.add(pair)
asked = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) >= 2 and row[0] in (1, 2, 3), "an event starts with 1, 2 or 3")
    need(len(row) == (3 if row[0] == 1 else 2), "an event has the right number of integers")
    need(1 <= row[1] <= (m if row[0] == 3 else n), "the crossing or the road exists")
    if row[0] == 1:
        need(1 <= row[2] <= 1000, "x is 1 to 1000")
    asked += row[0] == 2
need(asked > 0, "at least one question")

need(AT == len(DATA), "extra lines at the end")
