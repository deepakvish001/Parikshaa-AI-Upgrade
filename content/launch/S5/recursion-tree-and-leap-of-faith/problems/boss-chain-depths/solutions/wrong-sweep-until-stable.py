import sys

# A boss chain can be 100000 people long, so a recursive level_of(i) would need 100000 frames.
# Python's default limit is 1000, so this reference does the same work with a loop and a list:
# walk up and remember the people passed (that list is our own call stack), then fill their
# levels on the way back, highest person first. level[x] == 0 means "not known yet".


def level_of(i, boss, level):
    path = []
    x = i
    # Going down the "calls": climb until a top boss is passed (x == 0) or a level is already known.
    while x != 0 and level[x] == 0:
        path.append(x)
        x = boss[x]
    # The stop is the base case: above a top boss the level is 0; a known level is used as it is.
    known = 0 if x == 0 else level[x]  # viz: base
    # Coming back up: the last person pushed is the highest one, so pop and add 1 each time.
    while path:
        y = path.pop()
        known = known + 1
        level[y] = known  # viz: fill
    return level[i]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    boss = [0] * (n + 1)
    for i in range(1, n + 1):
        boss[i] = int(data[i])
    level = [1] * (n + 1)
    level[0] = 0
    changed = True
    while changed:  # repeat level = boss level + 1 until nothing moves
        changed = False
        for i in range(1, n + 1):
            v = level[boss[i]] + 1
            if v != level[i]:
                level[i] = v
                changed = True
    out = [str(level[i]) for i in range(1, n + 1)]
    deepest = max(level)
    sys.stdout.write(" ".join(out) + "\n" + str(deepest) + "\n")


main()
