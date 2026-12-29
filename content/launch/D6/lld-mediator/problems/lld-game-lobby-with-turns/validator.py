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
size = {"lobby": 3, "guest": 2, "robot": 3, "sit": 1, "ready": 1, "leave": 1, "play": 2, "news": 1, "table": 1}
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
lobbies, kind, prints = set(), {}, 0
def num(w, lo, hi):
    need(w.isdigit() and lo <= int(w) <= hi, "a number out of range")
for _ in range(q):
    c, *a = line().split(" ")
    need(c in size and len(a) == size[c], "a command and its words")
    prints += c not in ("lobby", "guest", "robot")
    if c == "lobby":
        need(a[0] not in lobbies and 1 <= len(a[0]) <= 12 and set(a[0]) <= ok, "a new lobby")
        num(a[1], 2, 6)
        num(a[2], 1, 100)
        lobbies.add(a[0])
    elif c in ("guest", "robot"):
        need(a[0] not in kind and a[1] in lobbies and 1 <= len(a[0]) <= 12 and set(a[0]) <= ok, "a new guest")
        if c == "robot":
            num(a[2], 5, 100)
        kind[a[0]] = c
    elif c == "table":
        need(a[0] in lobbies, "an unknown lobby")
    else:
        need(a[0] in kind, "an unknown guest")
        need(c not in ("play", "news") or kind[a[0]] == "guest", "not for a robot")
        if c == "play":
            num(a[1], 1, 100)
need(prints > 0, "nothing is printed")
need(len(lobbies) <= 20 and len(kind) <= 100, "too many lobbies or guests")

need(AT == len(DATA), "extra lines at the end")
