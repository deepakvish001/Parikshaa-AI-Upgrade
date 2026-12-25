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


n, q = ints(2, 0)
need(n <= 200 and 1 <= q <= 4000, "n or q is out of range")


def good(s):
    need(1 <= len(s) <= 6 and s.isalpha() and s.islower(), "bad name")


seen = set()
for _ in range(n):
    part = line().split()
    good(part[0])
    need(len(part) == 2 and part[0] not in seen and 0 <= int(part[1]) <= 1000, "bad base line")
    seen.add(part[0])
depth = shows = 0
for _ in range(q):
    part = line().split()
    c = part[0]
    need(c in ("NEW", "END", "PUT", "OFF", "BASE", "GET", "COUNT"), "unknown command")
    need(len(part) == {"NEW": 1, "END": 1, "COUNT": 1, "OFF": 2, "GET": 2, "PUT": 3, "BASE": 3}[c], "wrong number of words")
    if len(part) > 1:
        good(part[1])
    if len(part) == 3:
        need(0 <= int(part[2]) <= 1000, "bad price")
    if c == "NEW":
        depth += 1
        need(depth <= 50, "too many layers")
    if c == "END":
        depth = max(0, depth - 1)
    shows += c in ("GET", "COUNT")
need(shows >= 1, "nothing to print")

need(AT == len(DATA), "extra lines at the end")
