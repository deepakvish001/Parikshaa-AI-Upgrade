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


q = ints(1, 1, 10**5)[0]
added = 0
buys = 0
want = {"ADD": 3, "PRICE": 3, "PAUSE": 2, "RESUME": 2, "BUY": 1}
for _ in range(q):
    w = line().split()
    need(len(w) > 0 and w[0] in want and len(w) == want[w[0]], "bad command")
    need(all(t.isdigit() for t in w[1:]), "numbers expected")
    if w[0] == "ADD":
        added += 1
        need(1 <= int(w[1]) <= 10**5 and 1 <= int(w[2]) <= 10**9, "ADD out of range")
    elif w[0] == "PRICE":
        need(1 <= int(w[1]) <= added and 1 <= int(w[2]) <= 10**9, "PRICE out of range")
    elif w[0] == "BUY":
        buys += 1
    else:
        need(1 <= int(w[1]) <= 10**5, "seller out of range")
need(buys >= 1, "at least one BUY")

need(AT == len(DATA), "extra lines at the end")
