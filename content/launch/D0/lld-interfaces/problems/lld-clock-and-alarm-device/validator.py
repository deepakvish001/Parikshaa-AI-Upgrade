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
size = {"wall": 2, "slow": 2, "bell": 1, "alarm": 3, "press": 1, "wake": 2, "off": 1, "move": 2, "now": 1, "advance": 1, "times": 0, "rings": 0}
kinds, asked = {}, 0
def number(text, lo, hi):
    need(text.isdigit() and lo <= int(text) <= hi, "a number out of range")
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word], "a command and its words")
    if word in ("wall", "slow", "bell", "alarm"):
        need(rest[0].isalnum() and rest[0] == rest[0].lower() and rest[0] not in kinds, "a new name")
        kinds[rest[0]] = word
        if word != "bell":
            number(rest[1], 0, 1439)
        need(word != "alarm" or rest[2] in ("clocks", "alarms", "both"), "where")
    elif word in ("press", "wake", "off", "move", "now"):
        good = {"press": ("bell",), "wake": ("bell", "alarm"), "off": ("bell", "alarm")}.get(word, ("wall", "slow", "alarm"))
        need(kinds.get(rest[0]) in good, "a device that can do this")
        if word == "wake":
            number(rest[1], 0, 1439)
        if word == "move":
            number(rest[1], 1, 5000)
    elif word == "advance":
        number(rest[0], 1, 5000)
    asked += word in ("now", "times", "rings")
need(len(kinds) <= 20, "too many devices")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
