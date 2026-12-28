import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d = int(data[at])
        shape = [int(x) for x in data[at + 1:at + 1 + d]]
        q = int(data[at + 1 + d])
        at += d + 2
        places = list(product(*[range(s) for s in shape]))
        value = [float(x) for x in data[at:at + len(places)]]
        at += len(places)
        slope = [0.0] * len(places)
        for _ in range(q):
            word = data[at]
            at += 2
            if word == "all":
                gone = set(range(d))
            else:
                gone = set(int(x) % d for x in word.split(","))
            groups = {}
            for i, place in enumerate(places):
                key = tuple(0 if a in gone else place[a] for a in range(d))
                groups.setdefault(key, []).append(i)
            tops = []
            for key in sorted(groups):
                members = groups[key]
                top = max(value[i] for i in members)
                winners = [i for i in members if value[i] == top]
                for i in winners:
                    slope[i] += float(data[at]) / len(winners)
                at += 1
                tops.append(top)
            print(" ".join("%.6f" % x for x in tops))
        print(" ".join("%.6f" % x for x in slope))


main()
