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
size = {"new": 1, "push": 1, "move": 2, "pop": 0, "top": 0, "size": 0, "room": 0, "pushed": 0, "show": 0, "sneak": 1}
made, asked = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(len(rest) >= 1 and (word == "many" or word in size and len(rest) == size[word] + 1), "a command and its parts")
    name = rest[0]
    need(0 < len(name) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name), "a name")
    if word == "new":
        made.add(name)
    need(name in made, "no stack has this name")
    if word == "move":
        need(rest[1] in made and rest[1] != name, "another stack that exists")
    numbers = rest[2:] if word == "move" else rest[1:]
    need(all(x.isdigit() for x in numbers), "a whole number")
    a = [int(x) for x in numbers]
    need(all(1 <= x <= 10000 for x in a), "a number out of range")
    need(word != "new" or a[0] <= 100, "limit")
    need(word != "move" or a[0] <= 20, "count")
    need(word != "many" or (len(a) >= 2 and a[0] <= 20 and len(a) == a[0] + 1), "k plates")
    asked += word != "new"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
