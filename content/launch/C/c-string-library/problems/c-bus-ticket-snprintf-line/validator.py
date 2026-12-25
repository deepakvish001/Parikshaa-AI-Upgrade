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


(q,) = ints(1, 1)
need(q <= 1000, "q is too large")
sizes = stops = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 5, "a ticket is too short")
    size, seat, k = int(parts[0]), int(parts[1]), int(parts[2])
    need(1 <= size <= 100000 and 1 <= seat <= 999 and k >= 1, "number out of range")
    need(len(parts) == 4 + k, "wrong number of stops")
    need(parts[3].isalpha() and len(parts[3]) <= 20, "bad name")
    need(all(p.isalpha() and len(p) <= 10 for p in parts[4:]), "bad stop")
    sizes += size
    stops += k
need(sizes <= 200000 and stops <= 400000, "too much data")

need(AT == len(DATA), "extra lines at the end")
