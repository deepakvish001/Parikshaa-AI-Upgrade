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
made, asked = set(), 0
for _ in range(q):
    p = line().split(" ")
    need(len(p) >= 2 and 1 <= len(p[1]) <= 10 and p[1].isalnum() and p[1] == p[1].lower(), "a command and a word")
    if p[0] == "wait":
        need(len(p) == 2 and p[1].isdigit() and 1 <= int(p[1]) <= 1000, "seconds")
        continue
    if p[0] == "door":
        need(len(p) == 4 and all(x.isdigit() and 1 <= int(x) <= 100 for x in p[2:]), "travel and hold")
        need(p[1] not in made, "every name is used once")
        made.add(p[1])
        continue
    need(len(p) == 2 and p[0] in ("call", "close", "block", "clear", "reset", "state", "motor"), "a known command")
    need(p[1] in made, "a door that was made")
    asked += p[0] in ("state", "motor")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
