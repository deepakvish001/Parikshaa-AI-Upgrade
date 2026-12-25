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


a, b, c, q = ints(4, 0, 1000)
need(a <= 500 and b <= 500 and c <= 500 and q >= 1, "too many")
ok = lambda s: 1 <= len(s) <= 8 and s.isalnum() and s.lower() == s
for part, total in enumerate((a, b, c)):
    seen = set()
    for _ in range(total):
        x, y = line().split(" ")
        need(ok(x) and x not in seen, "bad name")
        seen.add(x)
        if part == 0:
            need(y.isdigit() and int(y) <= 1000, "size")
        elif part == 1:
            need(y == "-" or (y.isdigit() and int(y) <= 100000), "count")
        else:
            need(ok(y), "field")
for _ in range(q):
    need(ok(line()), "query")

need(AT == len(DATA), "extra lines at the end")
