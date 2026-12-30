q = int(input())
keep = int(input())
loads, bookings, asks = [], [], []


def clean(load, step):
    """No booking on the load's day between its start and this step."""
    return not any(day == load["day"] and load["step"] < s < step for s, day in bookings)


for step in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "booked":
        bookings.append((step, w[2]))
    elif w[0] == "ask":
        mine = [x for x in loads if x["day"] == w[3] and clean(x, step)]
        ready = [x for x in mine if x["slots"] is not None and now < x["at"] + keep]
        going = [x for x in mine if x["at"] is None]
        if ready:
            print(w[2], ready[-1]["slots"])
            continue
        if not going:
            going = [{"day": w[3], "step": step, "at": None, "slots": None, "id": len(loads) + 1}]
            loads += going
            print("load", len(loads), w[3])
        asks.append((w[2], going[0]["id"]))
        print(w[2], "waits")
    else:
        number = int(w[2])
        if number > len(loads) or loads[number - 1]["at"] is not None:
            continue
        load = loads[number - 1]
        load["at"] = now
        load["slots"] = int(w[3]) if w[0] == "answer" else None
        for caller, wanted in asks:
            if wanted == number:
                print(caller, "sorry" if load["slots"] is None else load["slots"])
