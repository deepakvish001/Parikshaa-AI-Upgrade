import sys
from collections import Counter


def late_list(names, k):
    return Counter(names).most_common(k)
    order = Counter(names).most_common()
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
