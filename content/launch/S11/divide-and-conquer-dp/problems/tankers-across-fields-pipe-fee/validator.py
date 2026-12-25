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


m, W = line().split()
m, W = int(m), int(W)
need(1 <= m <= 60 and 1 <= W <= 4000, "m or W out of range")
total = 0
for _ in range(m):
    row = [int(v) for v in line().split()]
    need(len(row) >= 4, "short line")
    fee, s, rest = row[0], row[1], row[2:]
    need(0 <= fee <= 10**9 and s >= 1 and len(rest) == 2 * s, "bad fee or block count")
    loads, rates = rest[0::2], rest[1::2]
    need(min(loads) >= 1 and sum(loads) <= W, "bad loads")
    need(all(0 <= r <= 10**6 for r in rates), "bad rate")
    need(all(a >= b for a, b in zip(rates, rates[1:])), "rates must not go up")
    total += s
need(total <= 10**4, "too many blocks")

need(AT == len(DATA), "extra lines at the end")
