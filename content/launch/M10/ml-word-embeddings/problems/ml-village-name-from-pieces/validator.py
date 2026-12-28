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


def good(w):
    return 1 <= len(w) <= 30 and all("a" <= ch <= "z" for ch in w)


t = ints(1, 1, 40)[0]
for _ in range(t):
    V, B, d, lo, hi = ints(5, 1, 2000)
    need(2 <= V <= 300 and d <= 32 and lo <= hi <= 8, "sizes in range")
    seen = set()
    for _ in range(V):
        row = line().split()
        need(len(row) == d + 1 and good(row[0]), "a name and d numbers")
        need(all(-9 <= int(x) <= 9 for x in row[1:]), "values from -9 to 9")
        seen.add(row[0])
    need(len(seen) == V, "known names are different")
    for _ in range(B):
        ints(d, -9, 9)
    Q = ints(1, 1, 300)[0]
    row = line().split()
    need(len(row) == Q and all(good(w) for w in row), "Q names")

need(AT == len(DATA), "extra lines at the end")
