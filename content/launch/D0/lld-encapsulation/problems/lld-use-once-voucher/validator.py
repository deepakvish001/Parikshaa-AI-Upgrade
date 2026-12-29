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
size = {"make": 3, "redeem": 2, "state": 1, "label": 1, "same": 2}
letters = "abcdefghijklmnopqrstuvwxyz0123456789"
made, asked = set(), 0
def is_code(x):
    return 4 <= len(x) <= 12 and all(c in letters for c in x)
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its parts")
    need(rest[0] != "" and all(c in letters + "_-" for c in rest[0]), "a name")
    if name == "make":
        need(is_code(rest[1]), "a code")
        need(rest[2].isdigit() and rest[2] == str(int(rest[2])) and 1 <= int(rest[2]) <= 100000, "worth")
        made.add(rest[0])
        continue
    asked += 1
    need(rest[0] in made, "a voucher that is not made")
    need(name != "redeem" or is_code(rest[1]), "an attempt")
    need(name != "same" or rest[1] in made, "a second voucher that is not made")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
