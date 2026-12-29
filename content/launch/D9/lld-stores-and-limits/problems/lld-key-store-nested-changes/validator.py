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
size = {"set": 2, "setfor": 3, "get": 1, "remove": 1, "keys": 0, "begin": 0, "commit": 0, "rollback": 0}
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
asked = 0
for _ in range(q):
    words = line().split(" ")
    need(len(words) >= 2, "a command is too short")
    who, what, *rest = words
    if who == "tick":
        need(not rest and what.isdigit() and 1 <= int(what) <= 100000, "seconds")
        continue
    need(who in ("a", "b") and what in size and len(rest) == size[what], "a command and its words")
    need(all(1 <= len(w) <= 12 and set(w) <= good for w in rest), "a key or a value")
    need(what != "setfor" or (rest[1].isdigit() and 1 <= int(rest[1]) <= 100000), "seconds")
    asked += what in ("get", "remove", "keys", "commit", "rollback")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
