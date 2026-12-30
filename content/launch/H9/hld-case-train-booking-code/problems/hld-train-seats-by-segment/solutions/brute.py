def solve():
    q = int(input())
    seats, stops, keep, age = map(int, input().split())
    log = []      # [name, seat, a, b, made, paid, cancelled]
    shown = []    # (a, b, when, number)

    def live(now):
        return [t for t in log if not t[6] and (t[5] or now - t[4] < keep)]

    def stretches(now, a, b):
        """For every seat free from a to b: the length of the longest free journey around it."""
        tickets = live(now)
        out = []
        for seat in range(1, seats + 1):
            mine = [(t[2], t[3]) for t in tickets if t[1] == seat]
            best = 0
            for left in range(0, a + 1):
                for right in range(b, stops):
                    if all(right <= x or y <= left for x, y in mine):
                        best = max(best, right - left)
            if best:
                out.append((best, seat))
        return out

    for _ in range(q - 1):
        word, now, *rest = input().split()
        now = int(now)
        if word == "count":
            a, b = int(rest[0]), int(rest[1])
            number = None
            for x, y, when, value in shown:
                if (x, y) == (a, b) and now - when < age:
                    number = value
            if number is None:
                number = len(stretches(now, a, b))
                shown.append((a, b, now, number))
            print(f"{a}-{b} free {number}")
            continue
        name = rest[0]
        mine = [t for t in live(now) if t[0] == name]
        if word == "hold":
            if not mine:
                a, b = int(rest[1]), int(rest[2])
                options = stretches(now, a, b)
                if options:
                    mine = [[name, min(options)[1], a, b, now, False, False]]
                    log.append(mine[0])
            print(name, f"seat {mine[0][1]}" if mine else "none")
        elif word == "pay":
            for t in mine:
                t[5] = True
            print(name, "paid" if mine else "refund")
        else:
            for t in mine:
                t[6] = True
            print(name, "back" if mine else "nothing")


solve()
