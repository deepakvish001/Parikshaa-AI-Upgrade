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


k, q = ints(2, 1)
need(k <= 8 and q <= 40, "k or q is too large")
wants, waiting, testing, free = {}, [], set(), k
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 2 and parts[0] in ("in", "out", "trip"), "bad line")
    x = int(parts[1])
    need(1 <= x <= 99, "bad loco number")
    if parts[0] == "in":
        need(len(parts) == 3 and x not in wants, "bad arrival")
        wants[x] = int(parts[2])
        need(1 <= wants[x] <= k, "bad need")
        waiting.append(x)
    else:
        need(len(parts) == 2 and x in testing, "that loco is not testing")
        testing.remove(x)
        free += wants[x]
    while waiting and wants[waiting[0]] <= free:
        y = waiting.pop(0)
        free -= wants[y]
        testing.add(y)

need(AT == len(DATA), "extra lines at the end")
