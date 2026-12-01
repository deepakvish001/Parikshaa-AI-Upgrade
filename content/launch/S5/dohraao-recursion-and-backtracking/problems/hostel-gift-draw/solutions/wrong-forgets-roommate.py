import sys


# Wrong: only checks "not yourself". The roommate rule is forgotten, so ways
# where someone gives to their roommate are printed too.
def give_from(i):
    if i > n:
        ways.append(" ".join(map(str, p[1:])))
        return
    for v in range(1, n + 1):
        if used[v] or v == i:
            continue
        p[i] = v
        used[v] = True
        give_from(i + 1)
        used[v] = False


data = sys.stdin.read().split()
n = int(data[0])
room = [0] + [int(x) for x in data[1:1 + n]]
p = [0] * (n + 1)
used = [False] * (n + 1)
ways = []
give_from(1)
print("\n".join([str(len(ways))] + ways))
