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


def word(w):
    need(w.isalpha() and len(w) <= 8, "bad player name")
shelf = {}
for name in "abcde":
    a = line().split()
    need(a and 0 <= int(a[0]) <= 10 and len(a) == 1 + int(a[0]), "bad list")
    for w in a[1:]:
        word(w)
    shelf[name] = a[1:]
q = ints(1, 0, 300)[0]
size = {"same": 3, "copy": 3, "add": 3, "cut": 5, "join": 4}
for _ in range(q):
    a = line().split()
    need(a and a[0] in size and len(a) == size[a[0]], "bad command")
    op, x = a[0], a[1]
    need(x in shelf, "bad name")
    if op == "add":
        word(a[2])
        shelf[x].append(a[2])
    else:
        need(a[2] in shelf, "bad name")
        if op == "same":
            shelf[x] = shelf[a[2]]
        elif op == "copy":
            shelf[x] = shelf[a[2]][:]
        elif op == "join":
            need(a[3] in shelf, "bad name")
            shelf[x] = shelf[a[2]] + shelf[a[3]]
        else:
            i, k = int(a[3]), int(a[4])
            need(-100 <= i <= 100 and 0 <= k <= 100, "bad cut")
            source = shelf[a[2]]
            start = max(len(source) + i, 0) if i < 0 else min(i, len(source))
            shelf[x] = source[start:start + k]
            del source[start:start + k]
    need(len(shelf[x]) <= 100, "list too long")

need(AT == len(DATA), "extra lines at the end")
