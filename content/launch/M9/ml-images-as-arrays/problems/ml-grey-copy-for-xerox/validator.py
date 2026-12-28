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
total = 0
for _ in range(t):
    h, w, c = ints(3, 1, 40000)
    need(c in (1, 3), "C is 1 or 3")
    total += h * w
    row = line().split()
    need(len(row) == 3 and all(len(x) == 6 and 0 <= float(x) <= 1 for x in row), "three weights with 4 decimals")
    need(sum(round(float(x) * 10000) for x in row) == 10000, "the weights add up to 1")
    for _ in range(h):
        ints(w * c, 0, 255)
need(total <= 40000, "the sum of H * W is at most 40000")

need(AT == len(DATA), "extra lines at the end")
