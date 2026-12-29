import json


def life(entries):
    place, day, odd = "room", 0, []
    for e in entries:
        held = place not in ("room", "gone")
        possible = {"issue": place == "room", "scrap": place == "room", "pass": held, "return": held}[e["what"]]
        if not possible:
            odd.append(e["n"])
        elif e["what"] in ("issue", "pass"):
            place, day = "man " + e["to"], e["day"]
        else:
            place = "room" if e["what"] == "return" else "gone"
    return place, day, odd


for _ in range(int(input())):
    c = json.loads(input())
    entries = []
    for e in sorted(c["log"], key=lambda e: e["n"]):
        if not entries or entries[-1]["n"] != e["n"]:
            entries.append(e)
    wrong = [e["of"] for e in entries if e["what"] == "undo"]
    entries = [e for e in entries if e["what"] != "undo" and e["n"] not in wrong]
    out, room = {}, []
    odd = [e["n"] for e in entries if e["tool"] not in c["tools"]]
    for tool in sorted(c["tools"]):
        place, day, bad = life([e for e in entries if e["tool"] == tool])
        odd += bad
        if place == "room":
            room.append(tool)
        elif place != "gone":
            out[tool] = [place[4:], day]
    print(json.dumps({"out": out, "room": room, "odd": sorted(odd)}, sort_keys=True))
