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


a, b, q = ints(3, 0, 2000)
need(q >= 1, "no request")
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("P", "G", "L"), "bad request")
    need(len(w) == 2 or (w[0] == "L" and len(w) == 3), "bad length")
    need(w[1].isdigit() and 1 <= int(w[1]) <= 99999, "bad train")
    need(len(w) == 2 or (w[2].isdigit() and 1 <= int(w[2]) <= 999), "bad minutes")

need(AT == len(DATA), "extra lines at the end")
