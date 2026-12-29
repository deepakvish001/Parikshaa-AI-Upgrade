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


q = ints(1, 1, 600)[0]
size = {"new": 0, "plug": 1, "tag": 1, "unplug": 1, "text": 0, "names": 0, "unknown": 0}
asked = 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(all(x.isascii() and x.isalnum() and x == x.lower() and len(x) <= 8 for x in rest), "a word")
    if word == "run":
        need(rest and rest[0].isdigit() and 1 <= int(rest[0]) <= 5 and len(rest) == 1 + 2 * int(rest[0]), "the steps of run")
    else:
        need(word in size and len(rest) == size[word], "a command and its words")
        need(word != "plug" or rest[0] in ("append", "cut", "reverse", "stamp"), "a kind")
    asked += word != "new"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
