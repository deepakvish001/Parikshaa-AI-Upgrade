import sys
from collections import Counter


def late_list(names, k):
    last = {name: i for i, name in enumerate(names)}
    order = sorted(Counter(names).items(), key=lambda p: (-p[1], last[p[0]]))
    if len(order) <= k:
        return order
    cut = order[k - 1][1]
    return [(name, c) for name, c in order if c >= cut]


k = int(sys.stdin.readline())
names = [w for w in sys.stdin.readline().split() if w != "-"]
notice = late_list(names, k)
for name, c in notice:
    print(name, c)
if not notice:
    print("none")
