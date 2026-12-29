import json

for _ in range(int(input())):
    facts, notes, merges, said = {}, [], [], []

    def living(number):
        moved = True
        while moved:
            moved = False
            for m in merges:
                if m["on"] and m["child"] == number:
                    number, moved = m["into"], True
        return number

    def look(number, field):
        if facts[number][field] is not None:
            return facts[number][field]
        for m in merges:
            if m["on"] and m["into"] == number:
                value = look(m["child"], field)
                if value is not None:
                    return value
        return None

    for op, *a in json.loads(input())["ops"]:
        if op == "add":
            facts[a[0]] = dict(a[1])
        elif op == "visit":
            notes.append((a[0], a[1]))
        elif op == "set":
            facts[living(a[0])][a[1]] = a[2]
        elif op == "merge":
            into, child = living(a[0]), living(a[1])
            if into == child:
                said.append(None)
            else:
                merges.append({"on": True, "child": child, "into": into, "at": len(notes)})
                said.append(len(merges))
        elif op == "undo":
            if 1 <= a[0] <= len(merges) and merges[a[0] - 1]["on"]:
                m = merges[a[0] - 1]
                m["on"] = False
                said.append([text for number, text in notes[m["at"]:] if number == m["into"]])
            else:
                said.append(None)
        else:
            top = living(a[0])
            view = {f: look(top, f) for f in ("name", "phone", "power")}
            view["number"] = top
            view["visits"] = [text for number, text in notes if living(number) == top]
            said.append(view)
    print(json.dumps(said, sort_keys=True))
