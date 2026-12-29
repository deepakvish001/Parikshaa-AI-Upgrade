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
books = {"a": (set(), set()), "b": (set(), set())}
now, asked = "a", 0


def amount(x):
    need(x.isdigit() and str(int(x)) == x and int(x) <= 1000000, "a number out of range")


def plain(x):
    need(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-_" for c in x), "the form of a name")


for _ in range(q):
    word, *a = line().split(" ")
    need(len(a) > 0, "a word is missing")
    defined, other = books[now]
    if word == "use":
        need(a in (["a"], ["b"]), "book a or b")
        now = a[0]
    elif word == "give":
        need(len(a) == 2, "name and value")
        plain(a[0])
        amount(a[1])
        need(a[0] not in defined, "a defined fact is given")
        other.add(a[0])
    elif word == "get":
        need(len(a) == 1, "a name")
        plain(a[0])
        if a[0] not in defined:
            other.add(a[0])
        asked += 1
    else:
        if word in ("alltrue", "sum"):
            need(len(a) >= 2 and a[1] in list("0123456") and len(a) == 2 + int(a[1]), "name, k and k names")
            used = a[2:]
        elif word == "least":
            need(len(a) == 3, "name, fact, number")
            amount(a[2])
            used = [a[1]]
        else:
            need(word == "pick" and len(a) == 4, "a command")
            used = a[1:]
        for x in [a[0]] + used:
            plain(x)
        other.update(x for x in used if x not in defined)
        need(a[0] not in defined and a[0] not in other, "the name is taken")
        defined.add(a[0])
        need(len(defined) <= 100, "too many facts")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
