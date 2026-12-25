import sys
from bisect import bisect_left, insort


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    days = []
    units = {}
    watches = []
    out = []
    for _ in range(q):
        op = next(it)
        if op == "add":
            d, u = int(next(it)), int(next(it))
            if d not in units:
                insort(days, d)
                units[d] = 0
            units[d] += u
        elif op == "discard":
            cut = bisect_left(days, int(next(it)))
            out.append(str(sum(units.pop(d) for d in days[:cut])))
            del days[:cut]
        elif op == "watch":
            watches.append(int(next(it)))
        else:
            i = bisect_left(days, watches[int(next(it)) - 1])
            out.append(f"{days[i]} {units[days[i]]}" if i < len(days) else "none")
    print("\n".join(out))


main()
