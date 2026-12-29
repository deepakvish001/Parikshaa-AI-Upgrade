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
asked = 0


def amount(x, lo):
    need(x.isdigit() and str(int(x)) == x and lo <= int(x) <= 1000000, "a number out of range")


def plain(x):
    need(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-_" for c in x), "the form of a word")


for _ in range(q):
    word, *a = line().split(" ")
    if word == "use":
        need(a in (["a"], ["b"]), "table a or b")
    elif word == "op":
        need(len(a) == 2 and a[1] in ("atleast", "atmost", "equal", "multiple"), "word and kind")
        plain(a[0])
    elif word == "load":
        need(len(a) >= 3 and len(a) % 3 == 0 and len(a) <= 18, "the form of a rule")
        plain(a[0])
        amount(a[1], 1)
        plain(a[2])
        need(a[2] != "nobody", "a person called nobody")
        for i in range(3, len(a), 3):
            plain(a[i])
            plain(a[i + 1])
            amount(a[i + 2], 1)
        asked += 1
    else:
        need(word == "ask" and len(a) % 2 == 0 and len(a) <= 10, "a command")
        need(len(set(a[::2])) == len(a) // 2, "a field twice")
        for i in range(0, len(a), 2):
            plain(a[i])
            amount(a[i + 1], 0)
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
