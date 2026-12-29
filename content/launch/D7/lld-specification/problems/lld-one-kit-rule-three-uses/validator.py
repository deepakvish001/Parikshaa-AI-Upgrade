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
FIELDS = ("plates", "spoons", "cups", "bowls")
size, kits, asked = {}, set(), 0


def amount(x):
    need(x.isdigit() and str(int(x)) == x and int(x) <= 1000, "a number out of range")


def fresh(name, n):
    need(name not in size and name not in kits, "a name is used twice")
    need(1 <= len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-_" for c in name), "the form of a name")
    need(n <= 60, "the rule is too large")
    if n:
        size[name] = n
    else:
        kits.add(name)


for _ in range(q):
    word, *a = line().split(" ")
    if word in ("atleast", "atmost"):
        need(len(a) == 3 and a[1] in FIELDS, "name, field, number")
        amount(a[2])
        fresh(a[0], 1)
    elif word == "every":
        need(len(a) >= 2 and a[1] in list("0123456") and len(a) == 2 + int(a[1]), "name, k and k rules")
        need(all(r in size for r in a[2:]), "an unknown rule")
        fresh(a[0], 1 + sum(size[r] for r in a[2:]))
    elif word == "when":
        need(len(a) == 4 and a[1] in FIELDS and a[3] in size, "name, field, number, rule")
        amount(a[2])
        fresh(a[0], 1 + size[a[3]])
    elif word == "nofewer":
        need(len(a) == 3 and a[1] in FIELDS and a[2] in FIELDS, "name and two fields")
        fresh(a[0], 1)
    elif word == "kit":
        need(len(a) == 5 and len(kits) < 50, "name and four counts")
        for x in a[1:]:
            amount(x)
        fresh(a[0], 0)
    else:
        need(word in ("check", "lift", "filter", "build"), "a command")
        need(len(a) == (2 if word in ("check", "lift") else 1) and a[0] in size, "an unknown rule")
        need(len(a) == 1 or a[1] in kits, "an unknown kit")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
