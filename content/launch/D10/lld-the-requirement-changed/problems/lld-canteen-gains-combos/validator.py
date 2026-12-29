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


q = ints(1, 1, 1000)[0]
seen = set()
def word(s):
    need(s and all(c.isdigit() or c in "abcdefghijklmnopqrstuvwxyz_-" for c in s), "a name")
def num(s, lo, hi):
    need(s.isdigit() and str(int(s)) == s and lo <= int(s) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    if name == "price":
        need(len(a) == 2, "price item rupees")
        word(a[0])
        num(a[1], 1, 1000)
    elif name in ("add", "remove"):
        need(len(a) == 3, "order item count")
        word(a[0])
        word(a[1])
        num(a[2], 1, 20)
    elif name in ("combo", "percent"):
        need(len(a) >= 3, "a deal")
        word(a[0])
        need(a[0] not in seen, "a deal's name twice")
        seen.add(a[0])
        num(a[1], 1, 5000 if name == "combo" else 90)
        num(a[2], 1, 4)
        k = int(a[2])
        need(len(a) == 3 + 2 * k, "items of the deal")
        need(len(set(a[3::2])) == k, "an item twice in a deal")
        for i in range(k):
            word(a[3 + 2 * i])
            num(a[4 + 2 * i], 1, 20)
    else:
        need(name in ("receipt", "total", "close") and len(a) == 1, "a command")
        word(a[0])

need(AT == len(DATA), "extra lines at the end")
