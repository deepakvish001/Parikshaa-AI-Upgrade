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


n, q, d = ints(3, 0)
need(1 <= n <= 500 and 1 <= q <= 2000 and d <= 600, "bad sizes")
for _ in range(n):
    w = line().split()
    need(len(w) == 2 and len(w[0]) <= 8 and w[0].isalnum() and 0 <= int(w[1]) <= 1439, "bad train")
for _ in range(q):
    w = line().split()
    need(len(w) == 2, "bad command")
    if w[0] == "delay":
        need(0 <= int(w[1]) <= 600, "bad delay")
    else:
        need(w[0] == "call" and 1 <= int(w[1]) <= n, "bad call")

need(AT == len(DATA), "extra lines at the end")
