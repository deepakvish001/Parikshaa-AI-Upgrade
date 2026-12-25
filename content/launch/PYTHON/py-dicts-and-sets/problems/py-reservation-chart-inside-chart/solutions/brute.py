import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    seats = {}
    for line in lines[1:q + 1]:
        p = line.split()
        if p[0] == "book":
            key = (p[1], p[2], p[3])
            if key in seats:
                print("taken")
            else:
                seats[key] = p[4]
                print("booked")
        elif p[0] == "cancel":
            print(seats.pop((p[1], p[2], p[3]), "free"))
        else:
            mine = [k[1] for k in seats if k[0] == p[1]]
            names = sorted(set(mine), key=lambda c: int(c[1:]))
            parts = ["%s=%d" % (c, mine.count(c)) for c in names]
            print("trains=%d %s" % (len({k[0] for k in seats}), " ".join(parts) or "-"))
    print(len({k[0] for k in seats}), len({(k[0], k[1]) for k in seats}))


main()
