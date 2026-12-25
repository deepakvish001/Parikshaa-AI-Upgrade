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


head = line().split()
need(len(head) == 3 and all(x.isdigit() and str(int(x)) == x for x in head), "the first line needs three integers")
n, r, t = map(int, head)
need(1 <= n <= 300, "n must be from 1 to 300")
need(1 <= r <= 10**18, "r must be from 1 to 10^18")
need(1 <= t <= 6, "t must be from 1 to 6")
for _ in range(t):
    row = line().split()
    need(row and all(x in ("0", "1", "2", "3", "4") for x in row), "a type has numbers from 0 to 4")
    row = [int(x) for x in row]
    need(len(row) == row[0] + 1, "a type needs exactly c jumps")
    need(all(x >= 1 for x in row[1:]), "a jump is at least 1")
    need(all(a < b for a, b in zip(row[1:], row[2:])), "the jumps must increase")

need(AT == len(DATA), "extra lines at the end")
