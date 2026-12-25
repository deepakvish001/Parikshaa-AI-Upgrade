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


m, q = ints(2, 0)
need(m <= 1000 and 1 <= q <= 2000, "m or q is out of range")
first = [int(x) for x in line().split()]
need(len(first) == m and all(1 <= x <= 1000 for x in first), "bad old rolls")
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("add", "many", "remove"), "a bad command")
    if w[0] == "many":
        need(1 <= int(w[1]) <= 10 and len(w) == 2 + int(w[1]), "a bad count")
        rest = w[2:]
    else:
        need(len(w) == 2, "too many words")
        rest = w[1:]
    need(all(1 <= int(x) <= 1000 for x in rest), "a roll is out of range")

need(AT == len(DATA), "extra lines at the end")
