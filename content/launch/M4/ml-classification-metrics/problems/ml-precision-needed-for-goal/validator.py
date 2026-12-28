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
    n = ints(1, 1, 20000)[0]
    total += n
    need(total <= 20000, "the sum of n is at most 20000")
    for _ in range(n):
        row = line().split()
        need(len(row) == 3, "three numbers a question")
        r, b, g = map(float, row)
        need(0 <= r <= 1 and abs(r * 1000 - round(r * 1000)) < 1e-6, "recall from 0 to 1 with 3 decimals")
        need(0.1 <= b <= 5 and abs(b * 10 - round(b * 10)) < 1e-6, "beta from 0.1 to 5 with 1 decimal")
        need(0.001 <= g <= 1 and abs(g * 1000 - round(g * 1000)) < 1e-6, "target from 0.001 to 1 with 3 decimals")

need(AT == len(DATA), "extra lines at the end")
