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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3 and head[0].isdigit() and head[1].isdigit() and head[2] in ("L", "R"), "m n side")
    m, n = int(head[0]), int(head[1])
    need(1 <= m <= 40000 and 1 <= n <= 40000, "m and n from 1 to 40000")
    total += m * n
    need(total <= 40000, "the sum of m * n is at most 40000")
    for _ in range(m):
        row = line().split()
        need(len(row) == n and all(-100 <= float(x) <= 100 for x in row), "n numbers from -100 to 100")
    row = line().split()
    need(len(row) == (m if head[2] == "L" else n) and all(-10 <= float(x) <= 10 for x in row), "the knobs, from -10 to 10")

need(AT == len(DATA), "extra lines at the end")
