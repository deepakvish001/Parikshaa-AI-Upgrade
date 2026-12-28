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
    d, h, L, E, k, shared, w, M, tokens, mem = ints(10, 0, 10**18)
    need(1 <= d <= 20000 and 1 <= h <= 20000 and 1 <= L <= 200, "d, h, layers")
    need(1 <= k <= E <= 2000 and 1 <= M <= 2000, "k, experts, machines")
    need(shared <= 10**12 and w in (1, 2, 4, 8) and 1 <= tokens <= 100000 and mem >= 1, "shared, width, tokens, memory")

need(AT == len(DATA), "extra lines at the end")
