import sys
from math import log


def compare_groups(made, true):
    n = len(made)
    same = pairs = 0
    for i in range(n):
        for j in range(i):
            pairs += 1
            if (made[i] == made[j]) == (true[i] == true[j]):
                same += 1
    rand = same / pairs if pairs else 1.0
    right = 0
    info = 0.0
    for g in set(made):
        members = [y for x, y in zip(made, true) if x == g]
        right += max(members.count(y) for y in set(members))
        for y in set(members):
            both = members.count(y) / n
            info += both * (log(both) - log(len(members) / n) - log(true.count(y) / n))
    spread = 0.0
    for names in (made, true):
        for g in set(names):
            p = names.count(g) / n
            spread -= p * log(p)
    alone = len(set(made)) == 1 and len(set(true)) == 1
    return rand, right / n, 1.0 if alone else 2 * info / spread


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        made = data[at + 1:at + 1 + n]
        true = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        print("%.9f %.9f %.9f" % compare_groups(made, true))


main()
