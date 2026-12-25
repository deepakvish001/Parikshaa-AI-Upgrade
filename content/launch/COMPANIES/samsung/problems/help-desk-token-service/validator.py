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


q = ints(1, 1, 100000)[0]
for i in range(q):
    w = line().split()
    need(bool(w), "empty command")
    size = {"ADD": 4, "CANCEL": 2, "BOOST": 3, "SERVE": 1, "LEAVE": 2}.get(w[0])
    need(size == len(w), "bad command")
    v = [int(x) for x in w[1:]]
    if w[0] == "BOOST":
        need(1 <= v[0] <= 10**9 and -10**9 <= v[1] <= 10**9, "out of range")
    else:
        need(all(1 <= x <= 10**9 for x in v), "out of range")

need(AT == len(DATA), "extra lines at the end")
