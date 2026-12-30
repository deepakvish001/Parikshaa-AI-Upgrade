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
ok = lambda x: 1 <= len(x) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in x)
first, last = {}, {}
for _ in range(q):
    text = line()
    w = text.split(" ")
    if w[0] == "msg":
        need(len(w) in (6, 7) and w[3] == ("add" if len(w) == 6 else "give"), "a bad message")
        need(ok(w[1]) and all(map(ok, w[4:-1])) and w[2].isdigit(), "a bad name or number")
        need(w[-1].isdigit() and 1 <= int(w[-1]) <= 1000, "n out of range")
        need(len(w) == 6 or w[4] != w[5], "giver and taker are the same")
        d, k = w[1], int(w[2])
        if k == last.get(d, 0) + 1:
            last[d] = k
            first[d, k] = text
        else:
            need(first.get((d, k)) == text, "a number is left out, or a repeat is not the same")
    elif w[0] == "work":
        need(len(w) <= 21 and all(x[0] in "bar" and x[1:].isdigit() and int(x[1:]) >= 1 for x in w[1:]), "a bad crash")
    else:
        need(text == "show", "msg, work or show")

need(AT == len(DATA), "extra lines at the end")
