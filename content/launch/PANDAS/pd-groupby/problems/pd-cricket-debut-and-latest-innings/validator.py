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


(t,) = ints(1, 1, 100)
total = 0
for _ in range(t):
    (n,) = ints(1, 1, 3000)
    total += n
    seen = set()
    for _ in range(n):
        p = line().split()
        need(len(p) == 4, "a row needs four values")
        need(len(p[1]) == 10 and p[1][2] == "-" and p[1][5] == "-", "bad date")
        need(p[2].isdigit() and 1 <= int(p[2]) <= 100000 and p[2] not in seen, "bad match_no")
        seen.add(p[2])
        need(p[3] == "NA" or (p[3].isdigit() and int(p[3]) <= 200), "bad runs")
need(total <= 12000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
