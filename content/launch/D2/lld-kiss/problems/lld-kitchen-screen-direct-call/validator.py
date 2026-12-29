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
size = {"kitchen": 2, "open": 2, "look": 3, "order": 3, "ready": 3, "cancel": 3}
made, asked = set(), 0
def word(x):
    return x != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x)
for _ in range(q):
    p = line().split(" ")
    need(p[0] in size and len(p) == size[p[0]] and all(word(x) for x in p), "a command and its parts")
    if p[0] == "kitchen":
        made.add(p[1])
        continue
    need(p[1] in made, "no kitchen yet")
    need(p[0] != "look" or p[2] in ("yes", "no"), "yes or no")
    need(p[0] not in ("ready", "cancel") or (p[2].isdigit() and 1 <= int(p[2]) <= 2000), "number")
    asked += p[0] != "look"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
