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
size = {"cache": 3, "ask": 2, "forget": 2, "cities": 1, "temp": 2, "tick": 1, "down": 0, "up": 0, "log": 0}
made, asked = set(), 0
def num(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
for _ in range(q):
    cmd, *a = line().split(" ")
    need(cmd in size and len(a) == size[cmd], "a command and its words")
    need(all(x != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a word")
    if cmd == "cache":
        num(a[1], 0, 1000)
        num(a[2], 1, 50)
        made.add(a[0])
    elif cmd == "temp":
        num(a[1], 0, 50)
    elif cmd == "tick":
        num(a[0], 1, 1000)
    elif cmd in ("ask", "forget", "cities"):
        need(a[0] in made, "no such cache")
    asked += cmd in ("ask", "forget", "cities", "log")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
