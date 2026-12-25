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


t, = ints(1, 1, 200)
total = 0
for _ in range(t):
    n, k = ints(2, 1, 3000)
    total += n
    need(total <= 3000, "too many rows")
    seen = set()
    for _ in range(n):
        wing, roll, points = line().split()
        need(1 <= len(wing) <= 6 and wing[0].islower() and wing.isalnum() and wing == wing.lower(), "bad wing")
        need(1 <= int(roll) <= 100000 and 0 <= int(points) <= 1000, "out of range")
        need(roll not in seen, "roll repeats")
        seen.add(roll)

need(AT == len(DATA), "extra lines at the end")
