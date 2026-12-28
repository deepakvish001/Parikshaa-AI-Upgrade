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
tokens = tries = 0
for _ in range(t):
    V, m = ints(2, 1, 200000)
    need(V <= 40000, "V is at most 40000")
    tokens += V
    tries += m
    need(sum(ints(V, 0, 1000000)) >= 1, "p has a sum of at least 1")
    need(sum(ints(V, 0, 1000000)) >= 1, "q has a sum of at least 1")
need(tokens <= 40000 and tries <= 200000, "the sums of V and m")

need(AT == len(DATA), "extra lines at the end")
