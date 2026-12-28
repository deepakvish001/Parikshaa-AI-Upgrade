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
    vocab, ctx, d, layers, heads, hidden, bias, tied = ints(8, 0, 2000000)
    need(vocab >= 1 and ctx >= 1 and 1 <= d <= 65536 and 1 <= layers <= 200, "vocab, ctx, d or layers out of range")
    need(1 <= heads <= 256 and d % heads == 0 and 1 <= hidden <= 400000, "heads or hidden out of range")
    need(bias <= 1 and tied <= 1, "bias and tied are 0 or 1")

need(AT == len(DATA), "extra lines at the end")
