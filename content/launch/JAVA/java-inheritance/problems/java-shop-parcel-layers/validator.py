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


n, = ints(1, 1, 1000)
for _ in range(n):
    v = [int(x) for x in line().split()]
    need(len(v) >= 3 and 0 <= v[0] <= 3 and len(v) == 3 + max(0, v[0] - 1), "bad parcel line")
    need(1 <= v[1] <= 10000 and 1 <= v[2] <= 10000, "goods or grams out of range")
    need(all(0 <= x <= 100 for x in v[3:]), "card or km out of range")

need(AT == len(DATA), "extra lines at the end")
