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
    row = line().split()
    need(len(row) == 4, "q, r, line and goal")
    q, r, limit, goal = int(row[0]), int(row[1]), float(row[2]), int(row[3])
    need(1 <= q <= 5000 and 1 <= r <= 10 and 0.05 <= limit <= 1 and 1 <= goal <= 100, "q, r, line or goal out of range")
    total += q * r * r
    for _ in range(q):
        row = line().split()
        need(len(row) == r + 1 and row[0] in ("0", "1") and all(-3000 <= float(x) <= 0 for x in row[1:]), "right and r logs")
        for a in range(r):
            row = [float(x) for x in line().split()]
            need(len(row) == r and all(0 <= x <= 1 for x in row) and row[a] == 1, "r values from 0 to 1, 1 on the diagonal")
need(total <= 130000, "the sum of q * r * r is at most 130000")

need(AT == len(DATA), "extra lines at the end")
