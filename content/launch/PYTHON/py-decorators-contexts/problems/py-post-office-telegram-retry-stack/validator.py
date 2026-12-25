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


(j,) = ints(1, 1)
need(j <= 200, "too many jobs")
for _ in range(j):
    (n,) = ints(1, 0, 3)
    for _ in range(n):
        p = line().split()
        need(len(p) == 2 and 1 <= int(p[0]) <= 5 and p[1] in ("busy", "down", "line"), "bad layer")
    p = line().split()
    k = int(p[0])
    need(0 <= k <= 200 and len(p) == k + 1, "bad script")
    need(all(x in ("ok", "busy", "down", "address") for x in p[1:]), "bad outcome")
    p = line().split()
    need(len(p) == 2 and 1 <= int(p[0]) <= 5 and p[1].isalpha(), "bad send")

need(AT == len(DATA), "extra lines at the end")
