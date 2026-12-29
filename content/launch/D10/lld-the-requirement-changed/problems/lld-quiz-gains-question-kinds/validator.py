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
low = "abcdefghijklmnopqrstuvwxyz"
def word(s):
    need(s and all(c.isdigit() or c in low + "_-" for c in s), "a name")
def num(s, lo, hi):
    need(s.isdigit() and str(int(s)) == s and lo <= int(s) <= hi, "a number out of range")
def question(a):
    size = {"one": 3, "number": 4, "many": 3, "length": 3}
    need(a and a[0] in size and len(a) == size[a[0]], "a kind and its numbers")
    num(a[1], 1, 20)
    if a[0] == "number":
        num(a[2], 0, 9999)
        num(a[3], int(a[2]), 9999)
    elif a[0] == "length":
        num(a[2], 1, 8)
    else:
        need(1 <= len(a[2]) <= (6 if a[0] == "many" else 1) and all(c in low for c in a[2]), "the right letters")
        need(len(set(a[2])) == len(a[2]), "a right letter twice")
for _ in range(q):
    name, *a = line().split(" ")
    if name in ("new", "ranking"):
        need(a == [], "a command without words")
    elif name == "add":
        need(len(a) > 2, "add")
        word(a[0])
        num(a[1], 0, 20)
        question(a[2:])
    elif name == "replace":
        need(len(a) > 1, "replace")
        word(a[0])
        question(a[1:])
    else:
        size = {"answer": 3, "clear": 2, "score": 1}
        need(name in size and len(a) == size[name], "a command and its words")
        for w in a[:2]:
            word(w)
        if name == "answer":
            need(1 <= len(a[2]) <= 8 and all(c in low or c.isdigit() for c in a[2]), "a text")

need(AT == len(DATA), "extra lines at the end")
