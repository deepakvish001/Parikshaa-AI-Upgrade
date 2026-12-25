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


t, = ints(1, 1)
need(t <= 200, "t is too large")
total = 0
for _ in range(t):
    n, rate, fixed = ints(3, 0)
    total += n
    need(n >= 1 and total <= 3000, "bad number of rows")
    need(1 <= rate <= 100 and fixed <= 1000, "bad rate or fixed")
    need(line() == "room,units,paid", "bad heading")
    for _ in range(n):
        room, units, paid = [int(v) for v in line().split(",")]
        need(1 <= room <= 9999 and 0 <= units <= 100000 and 0 <= paid <= 20000000, "bad row")

need(AT == len(DATA), "extra lines at the end")
