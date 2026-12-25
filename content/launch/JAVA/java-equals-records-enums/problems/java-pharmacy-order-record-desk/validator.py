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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
size = 0
for _ in range(q):
    text = line()
    size += len(text) + 1
    p = text.split()
    need(p and p[0] in ("s", "peek", "serve"), "unknown command")
    if p[0] != "s":
        need(len(p) == 1, "bad command")
        continue
    need(len(p) >= 4 and p[2] in ("ICU", "WARD", "OPD"), "bad submit")
    patient, k = int(p[1]), int(p[3])
    need(0 <= patient <= 100000 and 0 <= k <= 8 and len(p) == 4 + k, "bad patient or count")
    need(all(0 <= int(x) <= 1000 for x in p[4:]), "bad dose")
need(size <= 800000, "input is too long")

need(AT == len(DATA), "extra lines at the end")
