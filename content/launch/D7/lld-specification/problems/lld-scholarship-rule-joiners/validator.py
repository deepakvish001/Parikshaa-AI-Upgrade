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
size, number, joined, asked = {}, {}, set(), 0


def amount(x):
    need(x.isdigit() and str(int(x)) == x and int(x) <= 1000000, "a number out of range")


def fresh(name, n):
    need(name not in size, "a name is used twice")
    need(1 <= len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-_" for c in name), "the form of a name")
    need(n <= 200, "the rule is too large")
    size[name] = n
    number[name] = len(number)


for _ in range(q):
    word, *a = line().split(" ")
    if word == "student":
        need(len(a) == 3, "three numbers")
        for x in a:
            amount(x)
    elif word in ("least", "below"):
        need(len(a) == 3 and a[1] in ("marks", "income", "distance"), "name, field, number")
        amount(a[2])
        fresh(a[0], 1)
    elif word in ("all", "any"):
        need(len(a) >= 2 and a[1] in list("0123456") and len(a) == 2 + int(a[1]), "name, k and k rules")
        need(all(r in size for r in a[2:]), "an unknown rule")
        fresh(a[0], 1 + sum(size[r] for r in a[2:]))
        joined.add(a[0])
    elif word == "not":
        need(len(a) == 2 and a[1] in size, "an unknown rule")
        fresh(a[0], 1 + size[a[1]])
    elif word == "more":
        need(len(a) == 2 and a[0] in joined and a[1] in size, "an unknown rule")
        need(number[a[1]] < number[a[0]], "the added rule is younger")
    else:
        need(word == "check" and len(a) == 1 and a[0] in size, "a command")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
