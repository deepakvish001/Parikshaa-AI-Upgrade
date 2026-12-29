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
ints(1, 1, 100)
videos, takes, ended = set(), set(), set()
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("add", "take", "done", "crash"), "an unknown command")
    need(len(w) == (3 if w[0] == "add" else 2) and all(x.isalnum() for x in w), "a wrong number of words, or a strange name")
    if w[0] == "add":
        need(w[2] not in videos, "a video's name is used twice")
        videos.add(w[2])
    elif w[0] == "take":
        need(w[1] not in takes, "a take's name is used twice")
        takes.add(w[1])
    else:
        need(w[1] in takes and w[1] not in ended, "no such take, or it has ended already")
        ended.add(w[1])

need(AT == len(DATA), "extra lines at the end")
