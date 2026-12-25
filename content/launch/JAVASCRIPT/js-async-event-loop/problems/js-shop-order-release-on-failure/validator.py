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


m, q = ints(2, 1, 200)
need(m <= 50, "m")
seen = set()
for _ in range(m):
    w = line().split()
    need(len(w) == 2 and w[0] not in seen and 0 <= int(w[1]) <= 1000, "bad item")
    seen.add(w[0])
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("0", "1") and 0 <= int(w[1]) <= 30 and len(w) == 2 + int(w[1]), "bad order")
    need(all(x in seen for x in w[2:]), "unknown item")

need(AT == len(DATA), "extra lines at the end")
