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


n, m = ints(2)
need(1 <= n <= 2000, "n out of range")
need(0 <= m <= 2 * n, "m out of range")
seen = set()
used = [0] * (2 * n + 2)
for _ in range(m):
    x, y = ints(2, 1, n)
    need((x, y) not in seen, "a ban twice")
    seen.add((x, y))
    used[x] += 1
    used[n + y] += 1
need(max(used) <= 2, "a pilot or an aircraft is in more than 2 bans")

need(AT == len(DATA), "extra lines at the end")
