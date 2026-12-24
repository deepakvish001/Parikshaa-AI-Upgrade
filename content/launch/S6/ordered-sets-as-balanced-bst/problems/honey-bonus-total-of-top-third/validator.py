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


q = ints(1, 1, 10**5)[0]
have = {}
for _ in range(q):
    parts = line().split()
    need(len(parts) == 2 and parts[0] in ("add", "remove") and parts[1].isdigit(), "bad change")
    v = int(parts[1])
    need(1 <= v <= 10**9, "bad weight")
    if parts[0] == "add":
        have[v] = have.get(v, 0) + 1
    else:
        need(have.get(v, 0) > 0, "no such jar")
        have[v] -= 1

need(AT == len(DATA), "extra lines at the end")
