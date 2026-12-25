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


n = ints(1, 0, 20000)[0]
total = 0
for _ in range(n):
    a = line().split()
    need(len(a) >= 2 and a[0] in ("S", "B"), "bad item")
    if a[0] == "S":
        need(len(a) == 2, "bad letter")
        codes = a[1:]
    else:
        need(int(a[1]) == len(a) - 2, "bad bundle")
        codes = a[2:]
        total += len(codes)
        need(total <= 50000, "too many codes")
    for c in codes:
        need(1 <= len(c) <= 8 and all(ch.isdigit() or "A" <= ch <= "Z" for ch in c), "bad code")

need(AT == len(DATA), "extra lines at the end")
