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


(m,) = ints(1, 1)
need(m <= 2000, "m is too large")
for _ in range(m):
    p = line().split()
    c = int(p[0])
    need(0 <= c <= 13 and len(p) == c + 1, "bad row")
    for j, v in enumerate(p[1:]):
        if j < 3 and v == "?":
            continue
        if j == 1:
            need(100 <= int(v) <= 999, "bad room")
        elif j == 2:
            need(0 <= int(v) <= 23, "bad hour")
        else:
            need(v.isalpha() and v.islower(), "bad word")

need(AT == len(DATA), "extra lines at the end")
