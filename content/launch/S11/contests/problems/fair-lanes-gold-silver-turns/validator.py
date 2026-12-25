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


n, m = ints(2)
need(2 <= n <= 50000 and 1 <= m <= 50000, "n or m out of range")
for _ in range(m):
    parts = line().split()
    need(len(parts) == 3 and parts[2] in ("G", "S"), "a lane needs two stalls and G or S")
    a, b = int(parts[0]), int(parts[1])
    need(1 <= a <= n and 1 <= b <= n and a != b, "bad stalls")

need(AT == len(DATA), "extra lines at the end")
