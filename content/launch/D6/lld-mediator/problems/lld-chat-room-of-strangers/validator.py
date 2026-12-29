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
size = {"user": 2, "bot": 2, "join": 1, "leave": 1, "say": 2, "tell": 3, "inbox": 1}
kind = {}
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
for _ in range(q):
    c, *rest = line().split(" ")
    need(c in size and len(rest) == size[c], "a command and its words")
    need(all(1 <= len(w) <= 12 and set(w) <= ok for w in rest), "a word")
    if c in ("user", "bot"):
        need(rest[0] not in kind and rest[1] in ("a", "b", "tap"), "a new name and a room")
        kind[rest[0]] = c
    else:
        need(rest[0] in kind, "an unknown member")
        need(c in ("join", "leave") or kind[rest[0]] == "user", "only a user can do that")
need(len(kind) <= 60, "too many members")

need(AT == len(DATA), "extra lines at the end")
