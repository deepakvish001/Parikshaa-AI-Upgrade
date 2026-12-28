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
    n = ints(1, 1, 50000)[0]
    total += n
    row = line().split()
    need(len(row) == n and row[0][:2] != "##", "n pieces, the first one not glued")
    for p in row:
        q = p[2:] if p[:2] == "##" else p
        need(1 <= len(q) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in q), "a piece is 1 to 8 letters or digits")
    row = line().split()
    need(len(row) == n, "n tags")
    for g in row:
        need(g == "O" or (g[:2] in ("B-", "I-") and 1 <= len(g) - 2 <= 6 and all("A" <= c <= "Z" for c in g[2:])), "a tag is O, B-X or I-X")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
