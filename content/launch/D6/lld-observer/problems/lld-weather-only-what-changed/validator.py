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
def good(word):
    need(1 <= len(word) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in word), "word")
made, asked = {}, 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in ("screen", "tape", "subscribe", "unsubscribe", "measure", "show") and a, "command")
    if command != "measure":
        good(a[0])
    if command in ("screen", "tape"):
        need(len(a) == 1 and a[0] not in made, "name made twice")
        made[a[0]] = command
        continue
    if command == "show":
        need(len(a) == 1 and made.get(a[0]) == "screen", "show needs a screen")
        asked += 1
        continue
    if command == "measure":
        words, values = a[1::2], a[2::2]
        need(len(words) == len(values) and all(v.isdigit() and int(v) <= 1000 for v in values), "values")
        count = a[0]
        asked += 1
    else:
        need(a[0] in made and len(a) >= 3, "unknown name")
        count, words = a[1], a[2:]
    need(count.isdigit() and 1 <= int(count) <= 6 and int(count) == len(words) == len(set(words)), "parts")
    for w in words:
        good(w)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
