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
size = {"way": 4, "use": 1, "fill": 2, "forward": 0, "page": 0, "form": 0, "mark": 1, "back": 1, "marks": 0, "asked": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "use":
        need(a[0] in ("1", "2"), "wizard 1 or 2")
    else:
        need(all(1 <= len(x) <= 10 and all("a" <= c <= "z" for c in x) for x in a), "words of 1 to 10 letters")
    if name == "way":
        need(a[1] != "any" or a[2] == "any", "any any")
    if name == "fill":
        need(a[0] != "any", "a field called any")
    asked += name not in ("way", "use", "mark")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
