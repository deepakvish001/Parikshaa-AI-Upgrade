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


t = ints(1, 1, 5 * 10**4)[0]
total = 0
for i in range(t):
    row = line().split()
    need(all(x.isdigit() for x in row) and len(row) >= 2, "a temple line is k and then k sizes")
    need(int(row[0]) == len(row) - 1, "k does not match the number of sizes")
    need(all(1 <= int(x) <= 10**6 for x in row[1:]), "a size is out of range")
    total += len(row) - 1
need(total <= 10**5, "the sum of k is at most 100000")

need(AT == len(DATA), "extra lines at the end")
