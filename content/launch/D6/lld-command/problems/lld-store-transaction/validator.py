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
size = {"put": 3, "take": 3, "note": 3, "commit": 1, "rollback": 1, "state": 1, "begin": 1, "get": 1, "diary": 0}
word = lambda s: 1 <= len(s) <= 8 and all("a" <= c <= "z" for c in s)
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    asked += name != "begin"
    if name == "get":
        need(word(a[0]), "key")
    elif name != "diary":
        need(a[0] in ("a", "b", "c"), "transaction")
    if len(a) == 3:
        need(word(a[1]), "key or word")
        if name == "note":
            need(a[2] in ("yes", "no"), "yes or no")
        else:
            need(a[2].isdigit() and (name == "take") <= int(a[2]) <= 100000, "number")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
