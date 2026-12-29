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
made, asked = {}, 0
for _ in range(q):
    row = line().split(" ")
    need(len(row) == 2, "a command and one word")
    command, word = row
    need(command in ("inbox", "bell", "join", "leave", "publish", "show"), "command")
    need(1 <= len(word) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in word), "word")
    if command in ("inbox", "bell"):
        need(word not in made, "name made twice")
        made[word] = command
        continue
    asked += 1
    need(command == "publish" or word in made, "unknown name")
    need(command != "show" or made[word] == "inbox", "show needs an inbox")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
