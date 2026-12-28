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
for _ in range(t):
    S, acts, m = ints(3, 0, 8)
    need(S >= 1 and acts >= 1 and m <= 6, "S and A from 1 to 8, m from 0 to 6")
    need(sum(ints(S, 0, 100)) == 100, "the prior adds up to 100")
    for _ in range(acts):
        ints(S, 0, 10 ** 6)
    for _ in range(m):
        price, O = ints(2, 0, 10 ** 6)
        need(1 <= O <= 3, "a test has 1 to 3 readings")
        for _ in range(S):
            need(sum(ints(O, 0, 100)) == 100, "every row of a table adds up to 100")

need(AT == len(DATA), "extra lines at the end")
