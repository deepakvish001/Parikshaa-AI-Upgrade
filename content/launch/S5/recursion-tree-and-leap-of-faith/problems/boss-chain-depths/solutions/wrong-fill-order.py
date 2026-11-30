import sys

# Wrong: the iterative rewrite fills the path in the order it was walked, starting from i and
# going up. But the person walked first (i) is the LOWEST one; the highest is the last one pushed.
# So on a path of 3 unknown people, i gets known + 1 and the top one gets known + 3: upside down.


def level_of(i, boss, level):
    path = []
    x = i
    while x != 0 and level[x] == 0:
        path.append(x)
        x = boss[x]
    known = 0 if x == 0 else level[x]
    for y in path:
        known = known + 1
        level[y] = known
    return level[i]


data = sys.stdin.buffer.read().split()
n = int(data[0])
boss = [0] + [int(x) for x in data[1:1 + n]]
level = [0] * (n + 1)
out = [level_of(i, boss, level) for i in range(1, n + 1)]
sys.stdout.write(" ".join(map(str, out)) + "\n" + str(max(out)) + "\n")
