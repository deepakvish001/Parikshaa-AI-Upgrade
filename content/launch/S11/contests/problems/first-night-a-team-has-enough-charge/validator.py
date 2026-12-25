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


n, m, k = line().split()
n, m, k = int(n), int(m), int(k)
need(all(1 <= v <= 20000 for v in (n, m, k)), "n, m or k out of range")
for _ in range(m):
    t, a, b = [int(x) for x in line().split()]
    need(t in (1, 2) and 1 <= a <= n, "bad event")
    need(1 <= b <= (n if t == 1 else 10000), "bad second value")
total = 0
for _ in range(k):
    row = [int(x) for x in line().split()]
    need(1 <= row[0] <= 10**13 and row[1] >= 1 and row[1] == len(row) - 2, "bad team")
    need(all(1 <= s <= n for s in row[2:]) and len(set(row[2:])) == row[1], "bad stations")
    total += row[1]
need(total <= 20000, "too many stations in all")

need(AT == len(DATA), "extra lines at the end")
