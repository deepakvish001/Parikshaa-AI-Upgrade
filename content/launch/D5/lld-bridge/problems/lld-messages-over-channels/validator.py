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


q = ints(1, 1, 1000)[0]
def word(x):
    return 1 <= len(x) <= 12 and all((c.isascii() and c.islower()) or c.isdigit() or c in "-_" for c in x)
channels, messages, asked = set(), set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(len(rest) >= 2 and all(word(x) for x in rest), "words")
    key, a = rest[0], rest[1]
    if name == "channel":
        need(len(rest) == 2 and a in ("sms", "mail", "radio"), "the kind of a channel")
        channels.add(key)
    elif name in ("plain", "urgent", "digest"):
        need(a in channels, "unknown channel")
        need(len(rest) == (2 if name == "plain" else 3), "the words of a message")
        need(name == "plain" or rest[2] in ("1", "2", "3", "4", "5"), "tries or size")
        messages.add(key)
    else:
        need(name in ("send", "waiting") and key in messages, "unknown command or message")
        need(len(rest) == 2 if name == "waiting" else 1 <= len(" ".join(rest[2:])) <= 60, "the text")
        asked += 1
need(asked > 0, "nothing is sent")

need(AT == len(DATA), "extra lines at the end")
