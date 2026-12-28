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


row = line().split()
need(len(row) == 6, "six numbers in the first line")
code, members, films, n, q = map(int, row[:5])
need(1 <= code <= 1000000 and 1 <= members <= 2000 and 1 <= films <= 500 and 1 <= n <= 50000 and 1 <= q <= 4000, "sizes in range")
need(0 < float(row[5]) <= 5, "the bar is above 0 and at most 5")
seen = set()
for _ in range(n):
    u, f, s = line().split()
    u, f, s = int(u), int(f), float(s)
    need(0 <= u < members and 0 <= f < films and (u, f) not in seen, "a new pair in range")
    need(1 <= s <= 5 and s * 2 == int(s * 2), "stars from 1 to 5 in half steps")
    seen.add((u, f))
for _ in range(q):
    u, f = ints(2, 0, 1999)
    need(u < members and f < films and (u, f) not in seen, "an asked pair has no card")

need(AT == len(DATA), "extra lines at the end")
