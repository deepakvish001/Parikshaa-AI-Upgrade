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


n, w, q = line().split()
n, w, q = int(n), int(w), int(q)
need(1 <= n <= 10**9 and 0 <= w <= 10**5 and 1 <= q <= 5 * 10**4, "bad header")
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("BOOK", "CANCEL", "STATUS", "AT", "REPORT"), "bad command")
    if p[0] == "BOOK":
        need(len(p) == 3 and p[1].isalpha() and p[1].islower() and len(p[1]) <= 8 and p[2] in ("0", "1"), "bad booking")
    elif p[0] == "REPORT":
        need(len(p) == 1, "bad report")
    else:
        need(len(p) == 2 and 1 <= int(p[1]) <= 10**9, "bad number")

need(AT == len(DATA), "extra lines at the end")
