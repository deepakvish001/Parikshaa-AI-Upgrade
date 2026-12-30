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


q = ints(1, 2, 2001)[0]
ints(1, 1, 9)
live, used = {}, set()
for _ in range(q - 1):
    p = line().split(" ")
    if p[0] == "start":
        need(len(p) == 2 and p[1].isalnum() and p[1] not in used, "start and a new name")
        used.add(p[1])
        live[p[1]] = (set(), {})
    elif p[0] == "close":
        need(len(p) == 2 and p[1] in live, "close and an open read")
        del live[p[1]]
    else:
        need(len(p) == 5 and p[0] == "reply" and p[1] in live and all(x.isdigit() for x in p[2:]), "reply, an open read and 3 numbers")
        node, version, price = [int(x) for x in p[2:]]
        need(1 <= node <= 20 and 1 <= version <= 1000 and 1 <= price <= 5000, "a number out of range")
        nodes, prices = live[p[1]]
        need(node not in nodes, "a node replies twice")
        nodes.add(node)
        need(prices.setdefault(version, price) == price, "one version with two prices")

need(AT == len(DATA), "extra lines at the end")
