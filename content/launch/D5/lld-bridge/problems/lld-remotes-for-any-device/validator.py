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
size = {"tv": 0, "fan": 0, "heater": 0, "basic": 1, "smart": 1, "press": 0, "up": 0, "down": 0, "mute": 0, "jump": 1, "connect": 1, "show": 0}
devices, remotes, smart, asked = set(), set(), set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] + 1, "a command and its words")
    key, a = rest[0], rest[1:]
    need(1 <= len(key) <= 12 and all((c.isascii() and c.islower()) or c.isdigit() or c in "-_" for c in key), "a name")
    if name in ("tv", "fan", "heater"):
        need(key not in devices, "a device's name is used once")
        devices.add(key)
    elif name in ("basic", "smart"):
        need(key not in remotes and a[0] in devices, "a new remote for a known device")
        remotes.add(key)
        if name == "smart":
            smart.add(key)
    elif name == "show":
        need(key in devices, "unknown device")
        asked += 1
    else:
        need(key in (remotes if name in ("press", "up", "down") else smart), "unknown remote")
        need(name != "connect" or a[0] in devices, "unknown device")
        need(name != "jump" or (a[0].isdigit() and 0 <= int(a[0]) <= 100), "a level out of range")
        asked += name != "connect"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
