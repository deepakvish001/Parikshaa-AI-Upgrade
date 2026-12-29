import json


def evening(c):
    clock, saved, refused = 0, [], []
    for r in c["requests"]:
        clock = max(clock, r["at"])
        fine = clock + c["usual"] <= r["until"]
        for takes, word in (r["paper"], r["press"]):
            if not fine:
                break
            room = 0
            while room < c["most"] and clock + room + 1 + c["save"] + c["back"] <= r["until"]:
                room += 1
            fine = takes <= room and word == "yes"
            clock += min(takes, room)
        if fine:
            clock += c["save"]
            saved.append([r["id"], clock + c["back"]])
        else:
            refused.append([r["id"], clock])
    return {"saved": saved, "refused": refused, "late": [], "left": []}


for _ in range(int(input())):
    print(json.dumps(evening(json.loads(input())), sort_keys=True))
