import re
import sys

# Plainly correct, by a different road: read the clerk's code by the rules of the
# statement, then rebuild the wagon list from it and compare.
GROUP = re.compile(r"([a-z])([1-9][0-9]*)")


def check(s, c):
    pos = 0
    groups = []
    while pos < len(c):
        m = GROUP.match(c, pos)
        if not m:
            return False  # not "a letter, then a count without leading zeros and not 0"
        groups.append((m.group(1), m.group(2)))
        pos = m.end()
    for k in range(1, len(groups)):
        if groups[k][0] == groups[k - 1][0]:
            return False  # 2 neighbouring groups with the same letter: a run was split
    built = []
    total = 0
    for ch, num in groups:
        if len(num) > 7:
            return False  # more wagons than any list has
        total += int(num)
        if total > len(s):
            return False
        built.append(ch * int(num))
    return "".join(built) == s


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append("YES" if check(data[1 + 2 * k], data[2 + 2 * k]) else "NO")
print("\n".join(out))
