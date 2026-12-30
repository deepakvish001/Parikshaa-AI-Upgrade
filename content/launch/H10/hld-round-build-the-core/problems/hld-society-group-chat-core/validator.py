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


q = ints(1, 1, 3000)[0]
size = {"join": 3, "leave": 3, "post": 5, "online": 2, "offline": 2, "got": 4, "read": 4, "unread": 2}
users, groups = set(), set()
for _ in range(q):
    w = line().split(" ")
    need(len(w) == size.get(w[0], 0) and all(x.isalnum() for x in w), "one call with its words")
    if w[0] in ("join", "leave", "post"):
        groups.add(w[1])
        users.add(w[2])
    else:
        users.add(w[1])
    if w[0] in ("got", "read"):
        groups.add(w[2])
        need(w[3].isdigit() and 1 <= int(w[3]) <= 10**6, "number")
need(len(users) <= 40 and len(groups) <= 10, "too many users or groups")

need(AT == len(DATA), "extra lines at the end")
