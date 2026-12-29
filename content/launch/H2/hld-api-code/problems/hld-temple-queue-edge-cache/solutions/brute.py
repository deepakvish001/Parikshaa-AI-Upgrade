def answer_of(origin, path, asked):
    text, fresh, extra, rule, names = origin[path]
    values = [asked.get(name) for name in names]
    body = "/".join([text] + ["-" if v is None else v for v in values])
    return {"path": path, "values": values, "body": body, "fresh_for": fresh,
            "dead_after": fresh + extra, "keep": rule == "keep"}


def store(copies, answer, now):
    if answer["keep"]:
        copies.append({**answer, "born": now, "alive": True, "awaited": False})


q = int(input())
origin, copies, travelling = {}, [], []
for _ in range(q):
    word, *rest = input().split()
    if word == "put":
        path, text, fresh, extra, rule, vary = rest
        origin[path] = (text, int(fresh), int(extra), rule, [] if vary == "-" else vary.split(","))
    elif word == "get":
        now, path = int(rest[0]), rest[1]
        asked = dict(pair.split("=") for pair in rest[2:])
        wanted = answer_of(origin, path, asked)
        mine = [c for c in copies if c["alive"] and c["path"] == path and c["values"] == wanted["values"]]
        usable = [c for c in mine if now < c["born"] + c["dead_after"]]
        if not usable:
            for c in mine:
                c["alive"] = False
            store(copies, wanted, now)
            print("miss", wanted["body"], "fetch")
        elif now < usable[0]["born"] + usable[0]["fresh_for"]:
            print("hit", usable[0]["body"])
        elif usable[0]["awaited"]:
            print("stale", usable[0]["body"])
        else:
            usable[0]["awaited"] = True
            travelling.append((usable[0], wanted))
            print("stale", usable[0]["body"], "refresh")
    elif travelling:
        old, answer = travelling.pop(0)
        if not old["alive"]:
            continue
        if word == "lost":
            old["awaited"] = False
        else:
            old["alive"] = False
            store(copies, answer, int(rest[0]))
