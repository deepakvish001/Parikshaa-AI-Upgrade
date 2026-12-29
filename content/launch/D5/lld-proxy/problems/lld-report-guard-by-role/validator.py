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
size = {"allow": 2, "forbid": 2, "can": 2, "user": 2, "title": 2, "read": 3, "write": 4, "clear": 3, "lend": 4, "log": 1}
users, asked = set(), 0
for _ in range(q):
    cmd, *a = line().split(" ")
    need(cmd in size and len(a) == size[cmd], "a command and its words")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a word")
    if cmd in ("allow", "forbid", "can"):
        need(a[1] in ("read", "write", "clear"), "action")
    elif cmd == "user":
        users.add(a[0])
    elif cmd == "log":
        need(a[0] in ("sales", "salary"), "report")
    else:
        need(a[0] in users and (cmd != "lend" or a[1] in users), "no such user")
        need(a[2 if cmd == "lend" else 1] in ("sales", "salary"), "report")
    asked += cmd not in ("allow", "forbid", "user")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
