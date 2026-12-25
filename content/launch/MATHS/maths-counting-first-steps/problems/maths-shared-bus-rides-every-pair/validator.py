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
n, b = int(head[0]), int(head[1])
need(1 <= n <= 10**5 and 1 <= b <= 10**5, "n or b out of range")
total = 0
for _ in range(n):
    row = [int(x) for x in line().split()]
    need(row and row[0] == len(row) - 1, "bad list length")
    need(len(set(row[1:])) == row[0], "a bus is written twice")
    need(all(1 <= x <= b for x in row[1:]), "bus out of range")
    total += row[0]
need(total <= 10**5, "too many rides")

need(AT == len(DATA), "extra lines at the end")
