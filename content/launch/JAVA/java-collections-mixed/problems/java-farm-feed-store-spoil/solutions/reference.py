import sys
from bisect import insort
from heapq import heappush, heappop


def main():
    lines = sys.stdin.read().split("\n")
    lots, days, total, heap, out = {}, {}, {}, [], []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        op = p[0]
        if op == "in":
            item, day, count = p[1], int(p[2]), int(p[3])
            have = lots.setdefault(item, {})
            if day not in have:
                have[day] = 0
                insort(days.setdefault(item, []), day)
                heappush(heap, (day, item))
            have[day] += count
            total[item] = total.get(item, 0) + count
        elif op == "use":
            item, want = p[1], int(p[2])
            got = 0
            order = days.get(item, [])
            while got < want and order:
                day = order[0]
                take = min(want - got, lots[item][day])
                got += take
                lots[item][day] -= take
                if lots[item][day] == 0:
                    del lots[item][day]
                    order.pop(0)
            total[item] = total.get(item, 0) - got
            out.append(got)
        elif op == "spoil":
            limit, gone = int(p[1]), 0
            while heap and heap[0][0] < limit:
                day, item = heappop(heap)
                if day in lots[item]:
                    count = lots[item].pop(day)
                    days[item].remove(day)
                    total[item] -= count
                    gone += count
            out.append(gone)
        else:
            out.append(total.get(p[1], 0))
    if out:
        print("\n".join(map(str, out)))


main()
