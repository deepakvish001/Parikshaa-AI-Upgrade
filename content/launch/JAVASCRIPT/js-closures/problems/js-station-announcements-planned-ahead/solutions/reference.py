import sys


def main():
    data = [list(map(int, x.split())) for x in sys.stdin.read().split("\n") if x.strip()]
    n, c = data[0]
    trains = data[1:n + 1]
    events = []
    for order, (minute, i, platform) in enumerate(data[n + 1:n + 1 + c]):
        events.append((minute, 0, order, i - 1, platform))
    serial = 0
    for i, (ident, start, repeats, gap, _) in enumerate(trains):
        for k in range(repeats):
            serial += 1
            events.append((start + k * gap, 1, serial, i, k + 1))
    events.sort()
    now = [t[4] for t in trains]
    out = []
    for minute, what, number, i, value in events:
        if what == 0:
            now[i] = value
        else:
            out.append(f"{minute} {trains[i][0]} {now[i]} {value}/{trains[i][2]} {number}")
    print("\n".join(out))


main()
