import sys
import bisect


def main():
    lines = sys.stdin.read().split("\n")
    order = []
    mine = {}
    clock = 0

    def drop(who):
        del order[bisect.bisect_left(order, mine.pop(who))]

    for line in lines[1:int(lines[0]) + 1]:
        part = line.split()
        if part[0] == "N":
            if order:
                who = order[0][2]
                drop(who)
                print(who)
            else:
                print(-1)
            continue
        who = int(part[1])
        if part[0] == "L":
            if who in mine:
                drop(who)
            continue
        if (part[0] == "A") == (who in mine):
            continue
        if who in mine:
            drop(who)
        clock += 1
        mine[who] = (-int(part[2]), clock, who)
        bisect.insort(order, mine[who])
    print("waiting", len(order))


main()
