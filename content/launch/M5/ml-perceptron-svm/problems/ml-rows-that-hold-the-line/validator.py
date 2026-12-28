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
    n, d = ints(2, 1, 20000)
    need(n >= 2 and d <= 40, "n from 2, d up to 40")
    total += n * d
    seen = set()
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 3 and row[d] in ("1", "-1"), "d numbers, a label, a multiplier, a limit")
        seen.add(row[d])
        need(all(abs(float(v)) <= 100 for v in row), "a number is from -100 to 100")
        need(0 <= float(row[d + 1]) <= float(row[d + 2]) and float(row[d + 2]) >= 0.001, "0 <= alpha <= cap, cap from 0.001")
    need(len(seen) == 2, "both labels occur")
need(total <= 40000, "the sum of n * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
