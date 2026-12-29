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
have, seen, asked, wraps = {"main": set()}, set(), 0, 0
word = lambda s: 0 < len(s) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
num = lambda s, top: s.isdigit() and 1 <= int(s) <= top
for _ in range(q):
    name, *a = line().split(" ")
    need(len(a) >= 3 and all(word(x) for x in a) and a[0] in have, "a command on a known wiring")
    mine = have[a[0]]
    if name == "sum":
        needs = a[3:]
        need(num(a[2], 3) and len(needs) == int(a[2]) and len(set(needs)) == len(needs), "the needs")
        need(all(x in mine and x > a[1] for x in needs), "needs have makers and come later")
        mine.add(a[1])
        seen.add(a[1])
    elif name == "fake":
        need(len(a) == 4 and a[2] in mine and num(a[3], 1000), "fake")
        have[a[1]] = set(mine)
    else:
        need(name in ("rate", "plus", "cap", "ask") and len(a) == 3, "a command")
        need(num(a[2], 100 if name == "ask" else 1000), "the number")
        if name == "rate":
            mine.add(a[1])
        need(name != "ask" or a[1] in mine, "asked without a maker")
        asked += name == "ask"
        wraps += name in ("plus", "cap")
        seen.add(a[1])
need(asked > 0 and wraps <= 200 and len(seen) <= 8, "nothing asked, or too much")

need(AT == len(DATA), "extra lines at the end")
