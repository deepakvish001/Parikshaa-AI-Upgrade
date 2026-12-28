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
looks = fails = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "s, n, lift, a, b")
    s, n = int(row[0]), int(row[1])
    lift, a, b = float(row[2]), float(row[3]), float(row[4])
    need(1 <= s <= 8 and 1 <= n <= 20000 and 1.1 <= lift <= 4, "s, n and lift in range")
    need(0.001 <= a <= 0.3 and 0.001 <= b <= 0.3, "a and b in range")
    shares = ints(s, 1, 100)
    need(all(x <= y for x, y in zip(shares, shares[1:])), "shares never fall")
    ints(n, 0, 100000)
    base = line().split()
    need(len(base) == n and all(0.0001 <= float(x) <= 0.2 for x in base), "n base chances")
    bad = [int(x) for x in line().split()]
    need(len(bad) >= 1 and bad[0] == len(bad) - 1, "f and then f numbers")
    need(all(x < y for x, y in zip(bad[1:], bad[2:])) and all(x >= 1 for x in bad[1:]), "bad is rising")
    looks += n
    fails += bad[0]
need(looks <= 40000 and fails <= 50000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
