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


t = ints(1, 1, 10000)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven numbers")
    E, P, al, Q, be, L, T = [float(x) for x in row]
    need(0 <= E <= 10 and E + 0.01 - 1e-9 <= L <= E + 5 + 1e-9, "E and target in range")
    need(1 <= P <= 1e6 and 1 <= Q <= 1e6 and 0.1 <= al <= 1 and 0.1 <= be <= 1, "law in range")
    need(0 <= T <= 1e20, "T in range")

need(AT == len(DATA), "extra lines at the end")
