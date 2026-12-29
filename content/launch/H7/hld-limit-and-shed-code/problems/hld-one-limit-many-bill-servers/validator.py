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


q = ints(1, 2, 2001)[0]
n, limit, window = ints(3, 1, 3600)
need(2 <= n <= 20 and limit <= 1000, "n or limit out of range")
last = 0
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("pay", "sync") and all(x.isdigit() for x in w[1:]) and len(w) >= 3, "pay or sync, a time and numbers")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    who = [int(x) for x in w[2:]]
    need(all(x < n for x in who), "no such server")
    if w[0] == "pay":
        need(len(who) == 1, "a payment comes to one server")
    else:
        need(len(who) >= 2 and all(a < b for a, b in zip(who, who[1:])), "a sync has 2 or more servers in order")

need(AT == len(DATA), "extra lines at the end")
