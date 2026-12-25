import sys
from bisect import bisect_left, bisect_right, insort
from collections import OrderedDict


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    total = {}
    group = {}
    scores = []
    out = []

    def take(name):
        s = total.pop(name)
        del group[s][name]
        if not group[s]:
            del group[s]
            del scores[bisect_left(scores, s)]

    def put(name, s):
        total[name] = s
        if s not in group:
            group[s] = OrderedDict()
            insort(scores, s)
        group[s][name] = True

    for _ in range(q):
        op = next(it)
        if op == "add":
            name, p = next(it), int(next(it))
            if name not in total:
                put(name, p)
            elif p != 0:
                s = total[name]
                take(name)
                put(name, s + p)
        elif op == "remove":
            name = next(it)
            if name in total:
                take(name)
        elif op == "top":
            if scores:
                s = scores[-1]
                out.append(f"{s} {len(group[s])} {next(iter(group[s]))}")
            else:
                out.append("none")
        else:
            name = next(it)
            i = bisect_right(scores, total[name]) if name in total else len(scores)
            if i < len(scores):
                s = scores[i]
                out.append(f"{next(iter(group[s]))} {s}")
            else:
                out.append("none")
    print("\n".join(out))


main()
