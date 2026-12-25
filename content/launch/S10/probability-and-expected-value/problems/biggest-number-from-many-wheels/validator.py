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


n = ints(1, 1, 6 * 10**4)[0]
total = 0
for _ in range(n):
    row = line().split()
    need(len(row) >= 2, "a wheel needs m and at least one number")
    m = int(row[0])
    need(m == len(row) - 1, "m does not match the wheel")
    total += m
    need(all(1 <= int(x) <= 10**9 for x in row[1:]), "number out of range")
need(total <= 6 * 10**4, "too many sectors")

need(AT == len(DATA), "extra lines at the end")
