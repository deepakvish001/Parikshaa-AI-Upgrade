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


n, q = ints(2, 0, 1000)
need(n <= 200 and q >= 1, "limits")
ok = lambda s: 1 <= len(s) <= 8 and s.isalnum() and s.lower() == s
seen = set()
for _ in range(n):
    x, y = line().split(" ")
    need(ok(x) and x not in seen and y.isdigit() and int(y) <= 1000000, "stock")
    seen.add(x)
for _ in range(q):
    x, y = line().split(" ")
    need(ok(x) and y.isdigit() and 1 <= int(y) <= 1000000, "order")

need(AT == len(DATA), "extra lines at the end")
