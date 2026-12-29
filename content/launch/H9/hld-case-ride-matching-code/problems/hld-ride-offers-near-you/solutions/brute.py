def solve():
    q = int(input())
    reach, wait, fresh = map(int, input().split())
    last = {}      # driver -> (when, x, y)
    pickup = {}    # ride -> (x, y)
    offers = []    # [ride, driver, made, state], state: open, ended, riding, over
    lines = []

    def search(now, ride):
        px, py = pickup[ride]
        blocked = {d for r, d, _, state in offers if state in ("open", "riding") or r == ride}
        found = []
        for d in last:
            when, x, y = last[d]
            gap = (x - px) ** 2 + (y - py) ** 2
            if d not in blocked and now - when <= fresh and gap <= reach ** 2:
                found.append((gap, d))
        found.sort()
        if found:
            offers.append([ride, found[0][1], now, "open"])
            lines.append(f"{now} {ride} offered {found[0][1]}")
        else:
            lines.append(f"{now} {ride} nobody")

    clock = -1
    for _ in range(q - 1):
        word, now, *rest = input().split()
        now = int(now)
        rest = [int(v) for v in rest]
        while clock < now:
            clock += 1
            over = [o for o in offers if o[3] == "open" and o[2] + wait == clock]
            for o in over:
                o[3] = "ended"
            for ride in sorted(o[0] for o in over):
                search(clock, ride)
        if word == "at":
            last[rest[0]] = (now, rest[1], rest[2])
        elif word == "ask":
            pickup[rest[0]] = (rest[1], rest[2])
            search(now, rest[0])
        elif word == "done":
            for o in offers:
                if o[1] == rest[0] and o[3] == "riding":
                    o[3] = "over"
        else:
            mine = [o for o in offers if o[1] == rest[0] and o[0] == rest[1] and o[3] == "open"]
            if word == "yes":
                for o in mine:
                    o[3] = "riding"
                lines.append(f"{now} {rest[1]} {'taken' if mine else 'late'} {rest[0]}")
            elif mine:
                mine[0][3] = "ended"
                search(now, rest[1])
    print("\n".join(lines))


solve()
