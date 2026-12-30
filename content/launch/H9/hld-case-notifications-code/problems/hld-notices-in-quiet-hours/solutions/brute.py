def quiet_minutes(start, end):
    """Every minute of the day that is quiet, found by walking the clock."""
    minutes, m = set(), start
    while m != end:
        minutes.add(m)
        m = (m + 1) % 1440
    return minutes


q = int(input())
cap, life = map(int, input().split())
table = []       # [id, user, kind, taken, state]
log = []         # (user, day) of each delivered offer
settings = []    # every choice ever made
broken = set()
out = []
for _ in range(q - 1):
    w = input().split()
    if w[0] == "choose":
        settings.insert(0, (w[1], w[2], quiet_minutes(int(w[3]), int(w[4]))))
    elif w[0] == "down":
        broken.add(w[1])
    elif w[0] == "up":
        broken.discard(w[1])
    elif w[0] == "take":
        if any(row[0] == w[2] for row in table):
            out.append(w[2] + " repeat")
        else:
            table.append([w[2], w[3], w[4], int(w[1]), "waiting"])
            out.append(w[2] + " queued")
    else:
        now, room = int(w[1]), int(w[2])
        out.append("run " + w[1])
        sent, dropped = [], []
        works = [p for p in "AB" if p not in broken]
        for row in sorted((r for r in table if r[4] == "waiting"), key=lambda r: r[2] != "otp"):
            if len(sent) == room:
                break
            id, user, kind, taken, _state = row
            if kind == "otp":
                if taken + life < now:
                    row[4] = "gone"
                    dropped.append(id + " dropped late")
                    continue
            else:
                mine = [s for s in settings if s[0] == user][:1]
                if mine and mine[0][1] == "off":
                    row[4] = "gone"
                    dropped.append(id + " dropped off")
                    continue
                if mine and now % 1440 in mine[0][2]:
                    continue
                if log.count((user, now // 1440)) >= cap:
                    continue
            if works:
                row[4] = "gone"
                sent.append(id + " sent " + works[0])
                if kind == "offer":
                    log.append((user, now // 1440))
        out += sent + dropped
print("\n".join(out))
