def state(log):
    """For each report in the order it was added: [take that holds it, end of the lease]; removed ones are left out."""
    now_is = {}
    for what, name, take, end in log:
        if what == "gone":
            del now_is[name]
        else:
            now_is[name] = [take, end]
    return now_is


q = int(input())
lease = int(input())
log, got = [], {}
for _ in range(q - 1):
    kind, now, x = input().split()
    now = int(now)
    if kind == "add":
        log.append(("set", x, None, -1))
    elif kind == "take":
        free = [name for name, (_, end) in state(log).items() if end <= now]
        if free:
            got[x] = free[0]
            log.append(("set", free[0], x, now + lease))
        print(x, free[0] if free else "nothing")
    elif kind != "crash" and x in got:
        holder, end = state(log).get(got[x], [None, -1])
        good = holder == x and end > now
        if good:
            log.append(("gone", got[x], x, 0) if kind == "ack" else ("set", got[x], x, now + lease))
        print(x, "yes" if good else "no")
