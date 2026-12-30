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


q = ints(1, 2, 3001)[0]
ints(1, 1, 100)
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("add", "find", "scan") and len(w) == (3 if w[0] == "scan" else 2), "add, find or scan")
    need(all(x.isascii() and x.isdigit() and str(int(x)) == x and int(x) <= 10**9 for x in w[1:]), "a number from 0 to 10^9")
    if w[0] == "scan":
        need(int(w[1]) <= int(w[2]), "low is above high")

need(AT == len(DATA), "extra lines at the end")
