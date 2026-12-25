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


m, n, q = ints(3, 1, 50000)
need(q <= 40000, "q is too large")
have = [0] * (m + 1)
for y in ints(n, 1, m):
    have[y] += 1
asked = False
for _ in range(q):
    parts = [int(t) for t in line().split()]
    need(parts and parts[0] in (1, 2, 3), "bad event type")
    need(len(parts) == (3 if parts[0] == 3 else 2), "wrong number of values")
    need(all(1 <= v <= m for v in parts[1:]), "value out of range")
    if parts[0] == 1:
        have[parts[1]] += 1
    elif parts[0] == 2:
        need(have[parts[1]] > 0, "no coin of that year to remove")
        have[parts[1]] -= 1
    else:
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
