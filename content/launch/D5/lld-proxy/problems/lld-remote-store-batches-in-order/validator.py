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
size = {"store": 2, "put": 3, "get": 2, "flush": 1, "waiting": 1, "ready": 1, "value": 1, "trips": 0}
made, asked, n = set(), 0, 0
for _ in range(q):
    cmd, *a = line().split(" ")
    need(cmd in size and len(a) == size[cmd], "a command and its words")
    need(all(x != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a word")
    if cmd == "store":
        need(a[0] not in made and a[1].isdigit() and 1 <= int(a[1]) <= 1000, "a new name and a limit")
        made.add(a[0])
    elif cmd in ("ready", "value"):
        need(a[0].isdigit() and 1 <= int(a[0]) <= n, "no such later")
    elif cmd != "trips":
        need(a[0] in made, "no such store")
        need(cmd != "put" or (a[2].isdigit() and 1 <= int(a[2]) <= 9999 and a[2][0] != "0"), "value")
        n += cmd == "get"
    asked += cmd in ("ready", "value", "waiting", "trips")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
