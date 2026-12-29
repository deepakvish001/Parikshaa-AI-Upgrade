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


letters = "abcdefghijklmnopqrstuvwxyz"
def word(s):
    return 1 <= len(s) <= 12 and s[0] in letters and all(c in letters + "0123456789_-" for c in s) and s != "none"
def number(s, hi):
    return s.isdigit() and 1 <= int(s) <= hi
q = ints(1, 1, 2000)[0]
size = {"till": 0, "off": 2, "half": 2, "clear": 0, "take": 0, "who": 0, "sell": 2, "takings": 1}
tills = printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    tills += name == "till"
    printed += name != "till"
    if name in ("off", "half"):
        need(word(a[0]) and number(a[1], 1000), "a plug-in")
    elif name in ("sell", "takings"):
        need(number(a[0], tills), "a till that is open")
        need(name == "takings" or number(a[1], 100000), "amount")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
