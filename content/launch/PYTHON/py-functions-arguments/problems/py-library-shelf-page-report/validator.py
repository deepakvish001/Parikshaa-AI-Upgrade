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


n = ints(1, 0, 100)[0]
for _ in range(n):
    p = line().split()
    need(len(p) >= 2 and 1 <= len(p[0]) <= 8 and p[0].isalpha() and p[0].islower(), "bad name")
    k = int(p[1])
    need(0 <= k <= 100 and len(p) == 2 + k, "bad k")
    need(all(1 <= int(x) <= 100000 for x in p[2:]), "bad pages")

need(AT == len(DATA), "extra lines at the end")
