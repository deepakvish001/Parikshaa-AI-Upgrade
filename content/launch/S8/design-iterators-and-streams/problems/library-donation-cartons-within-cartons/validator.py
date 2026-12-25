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


m, q = ints(2, 1, 5 * 10**4)
need(m <= 5 * 10**4, "too many cartons")
seen = set()
total = 0
for i in range(1, m + 1):
    parts = [int(x) for x in line().split()]
    need(parts and parts[0] == len(parts) - 1, "length does not match")
    total += parts[0]
    for x in parts[1:]:
        if x < 0:
            j = -x
            need(i < j <= m and j not in seen, "bad carton")
            seen.add(j)
        else:
            need(1 <= x <= 10**6, "bad book")
need(len(seen) == m - 1, "a carton lies nowhere")
need(total <= 10**5, "too many things")
for _ in range(q):
    need(line().strip() in ("has_next", "next", "skip"), "unknown operation")

need(AT == len(DATA), "extra lines at the end")
