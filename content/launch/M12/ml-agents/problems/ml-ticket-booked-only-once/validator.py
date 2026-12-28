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


c = ints(1, 1, 60)[0]
total = 0
for _ in range(c):
    n, trains, tries, base, cap = ints(5, 1, 5000)
    need(trains <= 20 and tries <= 12 and base <= 100 and cap <= 1000, "trains, tries, base and cap within their limits")
    total += n
    ints(trains, 0, 5000)
    seen = set()
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == 4, "an order has four parts")
        need(row[0].isdigit() and 1 <= int(row[0]) <= 1000000 and int(row[0]) not in seen, "a new order number")
        seen.add(int(row[0]))
        need(row[1].isalpha() and row[1].islower() and len(row[1]) <= 10, "a name of small letters")
        need(row[2].isdigit() and int(row[2]) < trains, "a train that exists")
        need(len(row[3]) == tries and set(row[3]) <= set("olnd"), "one letter a try")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
