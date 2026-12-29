import json


def tool_board(tools, log):
    entries = {e["n"]: e for e in log}
    before = {}
    room, out, odd = set(tools), {}, []
    for n in sorted(entries):
        e = entries[n]
        what = e["what"]
        if what == "undo":
            if e["of"] in before:
                tool, was_in, holder = before.pop(e["of"])
                room.discard(tool)
                out.pop(tool, None)
                if holder:
                    out[tool] = holder
                elif was_in:
                    room.add(tool)
            continue
        before[n] = (e["tool"], e["tool"] in room, out.get(e["tool"]))
        tool = e["tool"]
        if tool not in (room if what in ("issue", "scrap") else out):
            odd.append(n)
        elif what in ("issue", "pass"):
            room.discard(tool)
            out[tool] = [e["to"], e["day"]]
        elif what == "return":
            del out[tool]
            room.add(tool)
        else:
            room.remove(tool)
    return {"out": out, "room": sorted(room), "odd": odd}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(tool_board(case["tools"], case["log"]), sort_keys=True))


main()
