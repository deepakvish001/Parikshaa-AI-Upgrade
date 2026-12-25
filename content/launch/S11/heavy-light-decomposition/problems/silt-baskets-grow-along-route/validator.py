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


n, q = ints(2, 1, 3 * 10**4)
need(n >= 2 and q <= 2 * 10**4, "n or q out of range")
up = ints(n - 1, 1)
for i, u in enumerate(up):
    need(u < i + 2, f"parent[{i + 2}] must be smaller than {i + 2}")
asked = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    if row and row[0] == 1:
        need(len(row) == 4 and 1 <= row[1] <= n and 1 <= row[2] <= n and 1 <= row[3] <= 1000, "bad trip")
    elif row and row[0] == 2:
        need(len(row) == 3 and 1 <= row[1] <= n and 1 <= row[2] <= n, "bad route question")
        asked += 1
    else:
        need(len(row) == 2 and row[0] == 3 and 1 <= row[1] <= n, "bad subtree question")
        asked += 1
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
