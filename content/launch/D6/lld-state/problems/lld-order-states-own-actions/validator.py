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
size = {"order": 3, "draft": 3, "check": 2, "act": 3, "actions": 2, "history": 2}
made, asked = set(), 0
for _ in range(q):
    p = line().split(" ")
    need(p[0] in size and len(p) == size[p[0]], "a command and its words")
    need(all(1 <= len(x) <= 10 and x.isalnum() and x == x.lower() for x in p[1:]), "small words")
    if p[0] in ("order", "draft"):
        need(p[2].isdigit() and 1 <= int(p[2]) <= 1000000, "amount")
        made.add(p[1])
        continue
    need(p[1] in made, "an order that was made")
    asked += p[0] != "check"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
