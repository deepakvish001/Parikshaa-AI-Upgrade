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


import re
q = ints(1, 1, 2000)[0]
form = {"north": "w", "south": "w", "own": "wr", "pack": "wwp", "more": "np", "price": "n", "open": "n"}
top = {"r": 100, "p": 500, "n": 2000}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in form and len(rest) == len(form[name]), "a command and its words")
    for sort, word in zip(form[name], rest):
        if sort == "w":
            need(re.fullmatch("[a-z0-9]{1,10}", word), "a word")
        else:
            need(word.isdigit() and word[0] != "0" and int(word) <= top[sort], "a number out of range")
    asked += form[name][0] == "n" or name == "pack"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
