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
need(n <= 100000 and q <= 100000, "n or q is too large")
on = set()
sent = 0
for _ in range(q):
    op, x = ints(2, 1)
    need(op <= 3, "bad query")
    if op == 3:
        need(x <= 9999, "bad train")
        sent += len(on)
        need(sent <= 60000, "too many messages")
        on = {r for r in on if r % 2 == 0}
    else:
        need(x <= n, "bad rider")
        if op == 1:
            on.add(x)
        else:
            on.discard(x)

need(AT == len(DATA), "extra lines at the end")
