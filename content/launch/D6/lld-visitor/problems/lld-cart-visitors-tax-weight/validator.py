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


q = ints(1, 1, 500)[0]
size = {"cart": 0, "book": 2, "fruit": 2, "lamp": 3}
asks = ("tax", "weight", "labels", "cost", "truck")
asked = 0
def good(name):
    return 0 < len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name)
for _ in range(q):
    word, *rest = line().split(" ")
    if word in asks:
        need(not rest, "a question has no words after it")
        asked += 1
        continue
    need(word in size and len(rest) == size[word] + 1 and good(rest[0]), "a command, a name and its numbers")
    need(all(x.isdigit() and x == str(int(x)) for x in rest[1:]), "whole numbers")
    a = [int(x) for x in rest[1:]]
    top = {"book": [10000, 1000], "fruit": [10000, 10000], "lamp": [10000, 10000, 1000]}.get(word, [])
    need(all(1 <= x <= t for x, t in zip(a, top)), "a number out of range")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
