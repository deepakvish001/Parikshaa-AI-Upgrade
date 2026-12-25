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


n, m, q = ints(3, 1)
need(n <= 1000 and m <= 1000 and q <= 5000, "too large")
size = {"open": 3, "close": 2, "shift": 3, "sell": 3, "ask": 2, "photo": 2, "done": 1}
for _ in range(q):
    w = line().split()
    need(len(w) > 0 and w[0] in size and len(w) == size[w[0]], "bad command")
    v = [int(x) for x in w[1:]]
    if w[0] in ("open", "close", "shift", "sell"):
        need(1 <= v[0] <= n, "bad place")
    if w[0] == "shift":
        need(1 <= v[1] <= n, "bad place")
    if w[0] == "sell":
        need(1 <= v[1] <= 1000000000, "bad value")
    if w[0] == "open":
        need(1 <= v[1] <= m, "bad sponsor")
    if w[0] in ("ask", "photo"):
        need(1 <= v[0] <= m, "bad sponsor")

need(AT == len(DATA), "extra lines at the end")
