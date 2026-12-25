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
need(n <= 2000 and q <= 2000, "n or q is too large")
ints(n, 0, 1000000000)
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("1", "2", "3"), "unknown command")
    v = [int(x) for x in w]
    if v[0] == 1:
        need(len(v) == 3 and 1 <= v[1] <= 10**9 and 0 <= v[2] <= 10**9, "bad cut")
    elif v[0] == 2:
        need(len(v) == 3 and 1 <= v[1] <= n and 0 <= v[2] <= 10**9, "bad write")
    else:
        need(len(v) == 1, "bad reset")

need(AT == len(DATA), "extra lines at the end")
