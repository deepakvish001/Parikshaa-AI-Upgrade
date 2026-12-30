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


q = ints(1, 2, 2001)[0]
cuts = [int(x) for x in line().split(" ")]
need(1 <= len(cuts) <= 20 and cuts[0] == 0 and cuts[-1] <= 10**9, "1 to 20 cuts, the first is 0")
need(all(a < b for a, b in zip(cuts, cuts[1:])), "the cuts grow")
shape = {"set": 3, "rank": 2, "top": 2, "around": 3, "sizes": 1}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in shape and len(w) == shape[w[0]], "a command and its words")
    if w[0] in ("set", "rank", "around"):
        need(1 <= len(w[1]) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w[1]), "a name of 1 to 8 characters")
    if w[0] == "set":
        need(w[2].isdigit() and int(w[2]) <= 10**9, "a score out of range")
    elif w[0] in ("top", "around"):
        need(w[-1].isdigit() and 1 <= int(w[-1]) <= 50, "n out of range")

need(AT == len(DATA), "extra lines at the end")
