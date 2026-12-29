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
games = {}
asked = 0
limits = {"start": (1, 12), "again": (1, 12), "slip": (2, 50), "rest": (1, 200), "bounce": (12, 200)}
for _ in range(q):
    name, *a = line().split(" ")
    need(name in limits or name in ("game", "jump", "roll", "where", "turn", "winner"), "a command")
    need(len(a) >= 1 and a[0].isalnum() and a[0] == a[0].lower(), "a game's name")
    g = a.pop(0)
    if name == "game":
        need(len(a) >= 3 and a[0].isdigit() and a[1].isdigit(), "the numbers of a game")
        people = a[2:]
        need(12 <= int(a[0]) <= 200 and 1 <= int(a[1]) <= 6 and len(people) == int(a[1]) == len(set(people)), "a game out of range")
        need(all(p.isalpha() and p == p.lower() for p in people), "a player's name")
        games[g] = (int(a[0]), people)
        continue
    need(g in games, "a game that was started")
    if name == "where":
        need(len(a) == 1 and a[0] in games[g][1], "a player of the game")
    elif name in ("turn", "winner"):
        need(len(a) == 0, "no numbers here")
    else:
        need(all(x.isdigit() for x in a), "whole numbers")
        nums = [int(x) for x in a]
        if name == "jump":
            need(len(nums) == 2 and max(nums) <= 300, "a jump")
        elif name == "roll":
            need(len(nums) >= 2 and 1 <= nums[0] <= 60 and len(nums) == nums[0] + 1, "the count of rolls")
            need(all(1 <= x <= 12 for x in nums[1:]), "a roll")
        else:
            need(len(nums) == 1 and limits[name][0] <= nums[0] <= limits[name][1], "a rule's number")
            need(name != "bounce" or nums[0] == games[g][0], "bounce names the last square")
    asked += name in ("jump", "roll", "where", "turn", "winner")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
