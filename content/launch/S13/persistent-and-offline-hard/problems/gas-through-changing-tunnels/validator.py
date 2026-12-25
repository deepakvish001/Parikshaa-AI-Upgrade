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
need(2 <= n <= 3 * 10**4 and q <= 5 * 10**4, "n or q is out of range")
is_open = [False]
readings = 0
for _ in range(q):
    e = [int(x) for x in line().split()]
    need(len(e) == (3 if e[0] in (1, 3) else 2) and 1 <= e[0] <= 4, "an event has the wrong form")
    if e[0] == 1:
        need(1 <= e[1] <= n and 1 <= e[2] <= n and e[1] != e[2], "a tunnel joins two different caves")
        is_open.append(True)
    elif e[0] == 2:
        need(1 <= e[1] < len(is_open) and is_open[e[1]], "the closed tunnel must be open")
        is_open[e[1]] = False
    else:
        need(1 <= e[1] <= n, "the cave must exist")
        if e[0] == 3:
            need(1 <= e[2] <= 10**9, "the strength is out of range")
        else:
            readings += 1
need(readings > 0, "there must be a reading")

need(AT == len(DATA), "extra lines at the end")
