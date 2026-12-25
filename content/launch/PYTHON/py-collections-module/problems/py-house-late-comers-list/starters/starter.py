import sys
from collections import Counter


def late_list(names, k):
    # TODO: your code here
    return []


k = int(sys.stdin.readline())
names = [w for w in sys.stdin.readline().split() if w != "-"]
notice = late_list(names, k)
for name, c in notice:
    print(name, c)
if not notice:
    print("none")
