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
form = {"open": "", "copies": "wn", "borrow": "wwn", "back": "wwn", "hold": "ww", "drop": "ww", "pay": "wn", "line": "w", "kept": "w"}
word = lambda x: 1 <= len(x) <= 10 and x.isascii() and x.isalpha() and x.islower()
number = lambda x, hi: x.isdigit() and str(int(x)) == x and 1 <= int(x) <= hi
seen, last, asked = set(), 1, 0
for _ in range(q):
    name, *w = line().split(" ")
    need(name in form and len(w) >= 2 and word(w[0]), "a command and a library")
    if name == "open":
        need(w[0] not in seen, "a library is opened once")
        seen.add(w[0])
        need(len(w) >= 5 and number(w[1], 30) and number(w[2], 10), "loanDays or limit")
        need((w[3], len(w)) in (("daily", 6), ("lump", 5)) and all(number(x, 1000) for x in w[4:]), "the policy")
        continue
    need(w[0] in seen, "a library that is open")
    f, w = form[name], w[1:]
    need(len(w) == len(f), "the parts of a command")
    top = {"copies": 20, "borrow": 2000, "back": 2000, "pay": 1000}.get(name, 1)
    need(all(word(x) if t == "w" else number(x, top) for t, x in zip(f, w)), "a name or a number")
    if name in ("borrow", "back"):
        need(int(w[2]) >= last, "days never go down")
        last = int(w[2])
    asked += name != "copies"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
