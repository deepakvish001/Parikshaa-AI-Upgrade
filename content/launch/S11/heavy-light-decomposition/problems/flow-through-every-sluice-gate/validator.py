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


n, q = ints(2, 1, 2 * 10**4)
need(n >= 2, "n out of range")
up = ints(n - 1, 1)
for i, u in enumerate(up):
    need(u < i + 2, f"parent[{i + 2}] must be smaller than {i + 2}")


def settings(row):
    need(len(row) == 3 and -(10**6) <= row[0] <= 10**6 and 0 <= row[1] <= row[2] <= 10**6, "bad settings")


for _ in range(n):
    settings([int(x) for x in line().split()])
asked = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    if row and row[0] == 1:
        need(len(row) == 5 and 1 <= row[1] <= n, "bad change")
        settings(row[2:])
    else:
        need(len(row) == 4 and row[0] == 2 and 1 <= row[1] <= n and 1 <= row[2] <= n and 0 <= row[3] <= 10**6, "bad flow")
        asked += 1
need(asked >= 1, "no flow")

need(AT == len(DATA), "extra lines at the end")
