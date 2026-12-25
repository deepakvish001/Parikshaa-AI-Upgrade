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


n, m, T = ints(3, 0)
row = ints(None, 0)
k = row[0]
need(1 <= n <= 2000 and m <= 3000 and k <= min(n, 200) and T <= 10**13, "a size is out of range")
rooms = row[1:]
need(len(rooms) == k and all(1 <= r <= n for r in rooms) and len(set(rooms)) == k, "bad rooms line")
for _ in range(m):
    u, v, w = ints(3, 1, 10**9)
    need(u <= n and v <= n and u != v, "bad junctions")

need(AT == len(DATA), "extra lines at the end")
