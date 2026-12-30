import json


def play(ask):
    needs, services, deadline = ask["needs"], ask["services"], ask["deadline"]
    wanted = list(ask["fields"])
    grown = True
    while grown:
        grown = False
        for field in list(wanted):
            more = needs.get(field.split(".")[0])
            if more and more not in wanted:
                wanted.append(more)
                grown = True
    state = {field.split(".")[0]: "waits" for field in wanted}
    ends, notes, values, closed = {}, [], {}, 0
    for now in range(deadline + 1):
        for name in state:
            if state[name] == "runs" and ends[name] == now:
                closed = now
                state[name] = "failed" if services[name]["data"] is None else "came"
                if state[name] == "came":
                    for field in wanted:
                        if field.split(".")[0] == name:
                            values[field] = services[name]["data"][field.split(".")[1]]
        for name in state:
            need = needs.get(name)
            if state[name] == "waits" and now < deadline and (need is None or need in values):
                state[name] = "runs"
                ends[name] = now + services[name]["ms"]
                names = ",".join(sorted(f.split(".")[1] for f in wanted if f.split(".")[0] == name))
                notes.append(f"{name}({names}{'' if need is None else '<-' + str(values[need])})")
    if "runs" in state.values():
        closed = deadline
    print("calls", *sorted(notes))
    lost = [field for field in ask["fields"] if field not in values]
    print(closed, "partial" if lost else "whole")
    for field in ask["fields"]:
        if field in values:
            print(field, values[field])
        else:
            print(field, "null", {"runs": "late", "waits": "skipped", "failed": "failed"}[state[field.split(".")[0]]])


for _ in range(int(input())):
    play(json.loads(input()))
