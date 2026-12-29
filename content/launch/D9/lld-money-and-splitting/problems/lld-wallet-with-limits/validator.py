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


q = ints(1, 1, 2000)[0]
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
word = lambda w: 1 <= len(w) <= 12 and set(w) <= ok
num = lambda w, lo, hi: w.isdigit() and lo <= int(w) <= hi
size = {"wallet": 2, "daily": 2, "times": 2, "guard": 2, "limit": 2, "add": 3, "pay": 3, "send": 4, "balance": 1, "statement": 2, "heard": 1}
wallets, limits, guards, on = set(), set(), set(), set()
last, asked = 1, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name] and word(a[0]), "a command and its words")
    if name in ("wallet", "daily", "times", "guard"):
        need(num(a[1], 1, 1000000), "a number out of range")
        group = wallets if name == "wallet" else limits
        need(a[0] not in group, "a name is made twice")
        group.add(a[0])
        if name == "guard":
            guards.add(a[0])
        continue
    if name == "heard":
        need(a[0] in guards, "heard asks a guard")
    else:
        need(a[0] in wallets, "an unknown wallet")
    if name == "limit":
        need(a[1] in limits and (a[0], a[1]) not in on, "a known limit, once")
        on.add((a[0], a[1]))
        continue
    asked += 1
    if name == "statement":
        need(num(a[1], 1, 100), "count")
    if name in ("add", "pay", "send"):
        need(num(a[1], last, 1000) and num(a[2], 1, 1000000), "day or amount")
        last = int(a[1])
    if name == "send":
        need(a[3] in wallets and a[3] != a[0], "another wallet")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
