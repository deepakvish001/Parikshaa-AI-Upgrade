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


n, q = ints(2, 1)
need(n <= 60 and q <= 2000, "n or q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) >= 4 and p[0] in ("B", "C"), "bad request")
    k, jam = int(p[1]), int(p[2])
    need(1 <= k <= 8 and 0 <= jam <= 8, "bad k or jam")
    need(len(p) == 3 + k + (p[0] == "B"), "wrong number of items")
    need(all(-100 <= int(v) <= 100 for v in p[3:3 + k]), "seat out of range")
    if p[0] == "B":
        need(len(p[-1]) == k and p[-1].isalpha() and p[-1].isupper(), "bad names")

need(AT == len(DATA), "extra lines at the end")
