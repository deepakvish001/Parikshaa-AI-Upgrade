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


n, m, q = ints(3, 0)
need(2 <= n <= 5 * 10**4 and m <= 5 * 10**4 and 1 <= q <= 15000, "n, m or q is out of range")
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a tunnel joins two different caves")
is_open = [True] * (m + 1)
asked = 0
for _ in range(q):
    e = ints(None, 1)
    need(e[0] <= 3 and len(e) == (2 if e[0] == 2 else 3), "an event has the wrong form")
    if e[0] == 2:
        need(e[1] < len(is_open) and is_open[e[1]], "the tunnel must be open")
        is_open[e[1]] = False
        continue
    need(max(e[1:]) <= n, "the cave must exist")
    if e[0] == 1:
        need(e[1] != e[2], "a tunnel joins two different caves")
        is_open.append(True)
    else:
        asked += 1
need(asked > 0, "there must be a question")

need(AT == len(DATA), "extra lines at the end")
