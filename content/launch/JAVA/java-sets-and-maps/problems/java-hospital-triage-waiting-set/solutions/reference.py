import sys
from bisect import bisect_left, insort


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    order = []
    info = {}
    out = []

    def drop(key):
        del order[bisect_left(order, key)]

    for t in range(q):
        op = next(it)
        if op == "add":
            who, sev = next(it), int(next(it))
            info[who] = (sev, t, who)
            insort(order, info[who])
        elif op == "change":
            who, sev = next(it), int(next(it))
            if who in info:
                old = info[who]
                drop(old)
                info[who] = (sev, old[1], who)
                insort(order, info[who])
        elif op == "leave":
            who = next(it)
            if who in info:
                drop(info.pop(who))
        else:
            if op == "next":
                i = bisect_left(order, (order[-1][0],)) if order else 0
            else:
                i = bisect_left(order, (int(next(it)),))
            if i < len(order):
                who = order[i][2]
                del order[i]
                del info[who]
                out.append(who)
            else:
                out.append("none")
    print("\n".join(out))


main()
