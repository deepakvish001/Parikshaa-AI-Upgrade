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


n = ints(1, 1, 30000)[0]
rows = []
seen = [0] * (n + 1)
for i in range(n):
    l, r = ints(2, 0, n)
    rows.append((l, r))
    for c in (l, r):
        if c:
            need(c != 1, "junction 1 is the top")
            seen[c] += 1
            need(seen[c] == 1, "a junction with two parents")
level = [(1, 0)]
count = 0
while level:
    count += len(level)
    base = level[0][1]
    need(level[-1][1] - base + 1 <= 2 * 10**9, "width too large")
    level = [(c, 2 * (p - base) + s) for x, p in level for s, c in enumerate(rows[x - 1]) if c]
need(count == n, "not one tree")

need(AT == len(DATA), "extra lines at the end")
