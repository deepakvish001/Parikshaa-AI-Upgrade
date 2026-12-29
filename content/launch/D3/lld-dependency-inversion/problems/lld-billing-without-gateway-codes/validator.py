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
word = lambda s: 1 <= len(s) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
now = None
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(all(word(x) for x in a), "words")
    need(name == "use" or now is not None, "the first command is use")
    if name == "use":
        need(len(a) == 1 and a[0] in ("swift", "bank", "cash"), "a kind")
        now = a[0]
    elif name == "next":
        need(len(a) > 1 and a[0].isdigit() and 1 <= int(a[0]) <= 6 and len(a) == int(a[0]) + 1, "k answers")
        if now == "swift":
            need(all(x.isdigit() and str(int(x)) == x and int(x) <= 999 for x in a[1:]), "codes")
        if now == "cash":
            need(all(x in ("paid", "later", "refused") for x in a[1:]), "answers of the desk")
    elif name == "charge":
        need(len(a) == 2 and a[1].isdigit() and 1 <= int(a[1]) <= 100000, "bill and amount")
        asked += 1
    else:
        need(name == "collected" and not a, "a command")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
