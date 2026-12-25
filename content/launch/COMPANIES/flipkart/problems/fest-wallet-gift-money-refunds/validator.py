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


q = ints(1, 1, 30000)[0]
shape = {"OPEN": "u", "ADD": "ua", "GIFT": "ua", "PAY": "pua", "REFUND": "pa", "SEND": "uua", "BALANCE": "u"}
for _ in range(q):
    w = line().split()
    need(len(w) > 0 and w[0] in shape, "unknown command")
    need(len(w) == len(shape[w[0]]) + 1, "wrong number of values")
    for kind, text in zip(shape[w[0]], w[1:]):
        need(text.isdigit() and 1 <= int(text) <= (10**9 if kind == "a" else 10**5), "value out of range")

need(AT == len(DATA), "extra lines at the end")
