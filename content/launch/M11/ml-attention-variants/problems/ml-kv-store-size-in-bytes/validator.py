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
    layers, full, window, heads, size, groups, latent, bits = ints(8, 0, 1000000)
    need(1 <= layers <= 200 and full <= layers and window >= 1, "layers, full or window")
    need(1 <= groups <= heads <= 128 and heads % groups == 0 and 1 <= size <= 256, "heads, groups or size")
    need(latent <= 65536 and bits in (4, 8, 16, 32), "latent or bits")
    batch, tokens, limit = ints(3, 0, 10 ** 15)
    need(1 <= batch <= 1024 and tokens <= 1000000, "batch or tokens")

need(AT == len(DATA), "extra lines at the end")
