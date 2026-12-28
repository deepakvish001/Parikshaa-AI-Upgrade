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
    n, c, k = ints(3, 1, 40000)
    need(n >= 2 and c <= 30 and k <= 20, "n at least 2, C at most 30, K at most 20")
    total += n
    for _ in range(c):
        row = [float(x) for x in line().split()]
        need(len(row) == k and all(0 <= x <= 1 for x in row) and abs(sum(row) - 1) < 1e-6, "a plan row holds K chances that add up to 1")
    for _ in range(n):
        row = line().split()
        need(len(row) == 4, "kind offer chance money")
        need(0 <= int(row[0]) < c and 0 <= int(row[1]) < k, "a kind and an offer that exist")
        need(0.01 <= float(row[2]) <= 1 and 0 <= float(row[3]) <= 1000, "a chance from 0.01 to 1, money from 0 to 1000")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
