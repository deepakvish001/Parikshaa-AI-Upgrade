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
size, boards, asked = {}, {}, 0


def amount(x):
    need(x.isdigit() and str(int(x)) == x and int(x) <= 1000000, "a number out of range")


def plain(x):
    need(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-_" for c in x), "the form of a word")


def fresh(name, n):
    plain(name)
    need(name not in size, "a name is used twice")
    need(n <= 200, "the rule is too large")
    size[name] = n


for _ in range(q):
    word, *a = line().split(" ")
    if word == "parcel":
        need(len(a) == 3, "three numbers")
        for x in a:
            amount(x)
    elif word == "most":
        need(len(a) == 4 and a[1] in ("weight", "length", "value"), "name, field, limit, reason")
        amount(a[2])
        plain(a[3])
        fresh(a[0], 1)
    elif word in ("every", "oneof"):
        need(len(a) >= 2 and a[1] in list("123456") and len(a) == 2 + int(a[1]), "name, k and k rules")
        need(all(r in size for r in a[2:]), "an unknown rule")
        fresh(a[0], 1 + sum(size[r] for r in a[2:]))
    elif word == "not":
        need(len(a) == 3 and a[1] in size, "an unknown rule")
        plain(a[2])
        fresh(a[0], 1 + size[a[1]])
    elif word == "notice":
        need(len(a) == 1, "a name")
        fresh(a[0], 1)
        boards[a[0]] = 0
    elif word == "put":
        need(len(a) == 2 and a[0] in boards and boards[a[0]] < 10, "a board with room")
        plain(a[1])
        boards[a[0]] += 1
    elif word == "wipe":
        need(len(a) == 1 and a[0] in boards, "an unknown board")
        boards[a[0]] = 0
    else:
        need(word == "check" and len(a) == 1 and a[0] in size and a[0] not in boards, "a command")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
