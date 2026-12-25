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


R, C = ints(2, 2, 300)
for _ in range(2):
    f = []
    for _ in range(R):
        row = line().strip()
        need(len(row) == C and set(row) <= set("LRUD"), "a row must have C letters L, R, U, D")
        f.append(row)
    for i in range(R):
        for j in range(C):
            if f[i][j] == "L":
                need(j + 1 < C and f[i][j + 1] == "R", "L needs R on its right")
            elif f[i][j] == "R":
                need(j > 0 and f[i][j - 1] == "L", "R needs L on its left")
            elif f[i][j] == "U":
                need(i + 1 < R and f[i + 1][j] == "D", "U needs D below it")
            else:
                need(i > 0 and f[i - 1][j] == "U", "D needs U above it")
for _ in range(R - 1):
    ints(C - 1, 1, 10**5)

need(AT == len(DATA), "extra lines at the end")
