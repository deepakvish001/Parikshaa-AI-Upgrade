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


n = ints(1, 1, 20000)[0]
total = 0
for _ in range(n):
    w = line().split()
    need(len(w) >= 2 and w[1].isdigit(), "bad order")
    m = int(w[1])
    total += m
    need(m <= 10 and len(w) == m + 2, "wrong number of dishes")
    need(all(1 <= len(x) <= 8 and x.isalpha() and x.islower() for x in [w[0]] + w[2:]), "bad name")
need(total <= 60000, "too many dishes")

need(AT == len(DATA), "extra lines at the end")
