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
q = ints(1, 1, 300)[0]
size = {"get": 1, "forget": 1, "size": 0, "fail": 1, "crowd": 2, "pair": 2}
broken, said = set(), 0
for _ in range(q):
    op, *a = line().split(" ")
    need(op in size and len(a) == size[op], "a command and its words")
    said += op != "fail"
    if a:
        need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a key")
    if op == "fail":
        broken.add(a[0])
    elif op == "get":
        broken.discard(a[0])
    elif op == "crowd":
        need(a[1].isdigit() and 2 <= int(a[1]) <= 8, "k")
        need(a[0] not in broken, "a key that will fail in a crowd")
    elif op == "pair":
        need(re.fullmatch(r"[a-z0-9_-]+", a[1]) and a[0] != a[1], "two different keys")
        need(not broken & set(a), "a key that will fail in a pair")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
