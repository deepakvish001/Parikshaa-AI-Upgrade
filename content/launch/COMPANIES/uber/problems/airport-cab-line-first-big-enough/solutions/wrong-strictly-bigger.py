import sys


def dispatch(seats, events):
    # events is a list of (kind, value). Return one string for each "R" event.
    n = len(seats)
    size = 1
    while size < n + len(events):
        size *= 2
    mx = [0] * (2 * size)
    cnt = [0] * (2 * size)
    place = [-1] * (n + len(events) + 1)
    who = [0] * size

    def put(p, value):
        i = size + p
        mx[i] = value
        cnt[i] = 1 if value else 0
        i //= 2
        while i:
            mx[i] = max(mx[2 * i], mx[2 * i + 1])
            cnt[i] = cnt[2 * i] + cnt[2 * i + 1]
            i //= 2

    used = 0
    number = 0
    for value in seats:
        number += 1
        place[number] = used
        who[used] = number
        put(used, value)
        used += 1
    out = []
    for kind, x in events:
        if kind == "J":
            number += 1
            place[number] = used
            who[used] = number
            put(used, x)
            used += 1  # viz: join
        elif kind == "L":
            if x <= number and place[x] >= 0:
                put(place[x], 0)  # viz: leave
                place[x] = -1
        elif mx[1] <= x:
            out.append("-1")  # viz: none
        else:
            i, ahead = 1, 0
            while i < size:
                i *= 2
                if mx[i] <= x:
                    ahead += cnt[i]
                    i += 1
            p = i - size
            cab, value = who[p], mx[i]
            out.append(f"{cab} {ahead}")
            put(p, 0)
            place[cab] = used
            who[used] = cab
            put(used, value)
            used += 1  # viz: take
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    seats = [int(v) for v in data[2:2 + n]]
    rest = data[2 + n:]
    events = [(rest[2 * i], int(rest[2 * i + 1])) for i in range(q)]
    for row in dispatch(seats, events):
        print(row)


main()
