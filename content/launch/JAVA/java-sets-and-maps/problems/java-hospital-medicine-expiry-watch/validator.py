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


q = ints(1, 1)[0]
need(q <= 60000, "q is too large")
made = 0
for _ in range(q):
    p = line().split()
    need(len(p) > 0 and p[0] in ("add", "discard", "watch", "peek"), "bad event")
    need(len(p) == (3 if p[0] == "add" else 2), "bad length")
    if p[0] == "peek":
        need(1 <= int(p[1]) <= made, "no such watch")
    else:
        need(all(1 <= int(v) <= 1000000 for v in p[1:]), "out of range")
        made += p[0] == "watch"

need(AT == len(DATA), "extra lines at the end")
