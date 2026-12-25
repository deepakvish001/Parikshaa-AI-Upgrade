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


import re
n = ints(1, 1, 5 * 10**4)[0]
out, balance, root = {}, {}, {}


def find(x):
    while root.setdefault(x, x) != x:
        root[x] = root[root[x]]
        x = root[x]
    return x


for _ in range(n):
    parts = line().split()
    need(len(parts) == 2, "a ticket has two stop names")
    a, b = parts
    need(re.fullmatch("[a-z]{1,6}", a) and re.fullmatch("[a-z]{1,6}", b), "a name has 1 to 6 small letters")
    need(a != b, "the two stops differ")
    balance[a] = balance.get(a, 0) + 1
    balance[b] = balance.get(b, 0) - 1
    root[find(a)] = find(b)
need("depot" in balance, "depot has a ticket")
need(all(find(x) == find("depot") for x in balance), "all tickets are connected")
off = sorted((v, k) for k, v in balance.items() if v != 0)
need(not off or (len(off) == 2 and off[0][0] == -1 and off[1] == (1, "depot")), "a journey from depot exists")

need(AT == len(DATA), "extra lines at the end")
