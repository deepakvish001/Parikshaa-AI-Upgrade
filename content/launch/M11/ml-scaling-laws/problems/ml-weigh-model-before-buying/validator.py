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


t = ints(1, 1, 60)[0]
top = [300000, 20000, 200, 20000, 20000, 100000, 1, 1000000, 10 ** 14, 4, 1000]
for _ in range(t):
    row = ints(11, 0, 10 ** 14)
    need(all((x >= 1 or i == 6) and x <= top[i] for i, x in enumerate(row)), "a number is out of its limits")
    V, d, L, h, g = row[:5]
    need(d % h == 0 and h % g == 0, "h divides d and g divides h")
    need(row[9] in (1, 2, 4), "p is 1, 2 or 4")

need(AT == len(DATA), "extra lines at the end")
