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


w, h, k = ints(3, 0, 10**5)
need(w >= 1 and h >= 1 and k <= 1500, "w, h at least 1 and k at most 1500")
seen = set()
for _ in range(k):
    x, y = ints(2, 0, 10**5)
    need(x <= w and y <= h, "trap inside the board")
    need((x, y) != (0, 0) and (x, y) != (w, h), "no trap at the start or the end")
    need((x, y) not in seen, "traps are different")
    seen.add((x, y))

need(AT == len(DATA), "extra lines at the end")
