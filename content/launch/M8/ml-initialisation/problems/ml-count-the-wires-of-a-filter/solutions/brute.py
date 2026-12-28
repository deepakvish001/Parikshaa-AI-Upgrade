import sys


def count_wires(shape, kind, groups, rule):
    if kind == "conv":
        c_out = shape[0]
        c_in = shape[1] * groups
    else:
        c_in = shape[0]
        c_out = shape[1] * groups
    places = [()]
    for k in shape[2:]:
        places = [p + (i,) for p in places for i in range(k)]
    arrive = leave = 0
    for i in range(c_in):
        for o in range(c_out):
            part_in = i * groups // c_in
            part_out = o * groups // c_out
            if part_in != part_out or (i > 0 and o > 0):
                continue
            for _ in places:
                if o == 0:
                    arrive += 1
                if i == 0:
                    leave += 1
    wires = {"xavier": arrive + leave, "he-in": arrive, "he-out": leave}[rule]
    return arrive, leave, (2 / wires) ** 0.5


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        w = row.split()
        shape = tuple(int(x) for x in w[3:])
        print("%d %d %.6f" % count_wires(shape, w[0], int(w[2]), w[1]))


main()
