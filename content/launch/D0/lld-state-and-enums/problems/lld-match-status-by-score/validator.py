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


q = ints(1, 2, 2000)[0]
size = {"league": 3, "knockout": 3, "move": 2, "goal": 2, "cancel": 2, "show": 1, "allowed": 1}
known = set()
asked = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in size and len(a) == size[command], "a command and its words")
    words = a[:1] if command == "move" else a
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in words), "a word")
    need(all(w != "-" for w in words), "a word that is only a dash")
    if command in ("league", "knockout"):
        need(a[1] != a[2], "a team against itself")
        known.add(a[0])
    need(a[0] in known, "an unknown match")
    if command == "move":
        need(a[1] in ("SCHEDULED", "PLAYING", "EXTRA_TIME", "SHOOTOUT", "FINISHED", "ABANDONED"), "a status")
    asked += command not in ("league", "knockout")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
