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


b = ints(1, 0)[0]
need(b <= 1000, "too many buses")
trips = tickets = 0
for _ in range(b):
    t = ints(1, 0)[0]
    trips += t
    need(trips <= 100000, "too many trips")
    for _ in range(t):
        p = [int(x) for x in line().split()]
        need(len(p) >= 1 and p[0] == len(p) - 1 and all(0 <= x <= 999 for x in p[1:]), "bad trip")
        tickets += p[0]
        need(tickets <= 100000, "too many tickets")

need(AT == len(DATA), "extra lines at the end")
