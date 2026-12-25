import sys


def book(chart, train, coach, seat, name):
    for t, coaches in chart.items():
        for c, booked in coaches.items():
            for s in booked:
                if t == train and c == coach and s == seat:
                    return False
    seats = chart.setdefault(train, {}).setdefault(coach, {})
    seats[seat] = name
    return True


def cancel(chart, train, coach, seat):
    seats = chart.get(train, {}).get(coach, {})
    if seat not in seats:
        return None
    name = seats.pop(seat)
    if not seats:
        del chart[train][coach]
        if not chart[train]:
            del chart[train]
    return name


def main():
    lines = sys.stdin.read().split("\n")
    chart = {}
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "book":
            train, coach, seat, name = p[1], p[2], int(p[3]), p[4]
            if book(chart, train, coach, seat, name):
                stored = chart.get(train, {}).get(coach, {}).get(seat)
                out.append("booked" if stored == name else "lost")
            else:
                out.append("taken")
        elif p[0] == "cancel":
            name = cancel(chart, p[1], p[2], int(p[3]))
            out.append("free" if name is None else name)
        else:
            coaches = chart.get(p[1], {})
            order = sorted(coaches, key=lambda c: int(c[1:]))
            parts = ["%s=%d" % (c, len(coaches[c])) for c in order]
            out.append("trains=%d %s" % (len(chart), " ".join(parts) or "-"))
    out.append("%d %d" % (len(chart), sum(len(c) for c in chart.values())))
    print("\n".join(out))


main()
