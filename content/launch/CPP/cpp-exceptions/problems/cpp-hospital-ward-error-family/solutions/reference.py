import sys


def main():
    data = sys.stdin.read().split()
    beds, blood, rare, q = map(int, data[:4])
    total = beds
    pos = 4
    out = []
    for _ in range(q):
        if data[pos] == "D":
            pos += 1
            if beds == total:
                msg = "error empty ward"
            else:
                beds += 1
                msg = "discharged"
        else:
            units, kind = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            stock = rare if kind else blood
            if units <= 0:
                msg = "error bad request"
            elif beds == 0:
                msg = "send away"
            elif units > stock:
                msg = ("call donor %d" if kind else "order blood %d") % (units - stock)
            else:
                beds -= 1
                if kind:
                    rare -= units
                else:
                    blood -= units
                msg = "admitted"
        out.append("%s %d %d %d" % (msg, beds, blood, rare))
    print("\n".join(out))


main()
