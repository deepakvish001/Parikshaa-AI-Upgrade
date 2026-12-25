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

    def remove(p):
        i = size + p
        mx[i] = cnt[i] = 0
        while i > 1:
            a, b = mx[i], mx[i ^ 1]
            i >>= 1
            mx[i] = a if a > b else b
            cnt[i] -= 1

    def add(p, value):
        i = size + p
        while i:
            cnt[i] += 1
            if mx[i] < value:
                mx[i] = value
            i >>= 1

    # The first n places are filled together, level by level.
    mx[size:size + n] = seats
    cnt[size:size + n] = [1] * n
    for i in range(size - 1, 0, -1):
        mx[i] = max(mx[2 * i], mx[2 * i + 1])
        cnt[i] = cnt[2 * i] + cnt[2 * i + 1]
    place[1:n + 1] = range(n)
    who[:n] = range(1, n + 1)
    used = number = n
    out = []
    for kind, x in events:
        if kind == "J":
            number += 1
            place[number] = used
            who[used] = number
            add(used, x)
            used += 1  # viz: join
        elif kind == "L":
            if x <= number and place[x] >= 0:
                remove(place[x])  # viz: leave
                place[x] = -1
        elif mx[1] < x:
            out.append("-1")  # viz: none
        else:
            i, ahead = 1, 0
            while i < size:
                i *= 2
                if mx[i] < x:
                    ahead += cnt[i]
                    i += 1
            p = i - size
            cab, value = who[p], mx[i]
            out.append(f"{cab} {ahead}")
            remove(p)
            place[cab] = used
            who[used] = cab
            add(used, value)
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
