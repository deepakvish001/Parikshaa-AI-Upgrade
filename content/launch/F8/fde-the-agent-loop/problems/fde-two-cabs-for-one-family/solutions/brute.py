import json

for _ in range(int(input())):
    case = json.loads(input())
    call, reads, starts = 0, 0, 1
    booked, returned = [], []
    for step in case["steps"]:
        kind, code = case["kinds"][step["tool"]], None
        while True:
            call += 1
            hits = [c["when"] for c in case["crashes"] if c["call"] == call]
            reached = "before" not in hits
            if reached and kind == "read":
                reads += 1
                result = {"price": 1000 + reads}
            elif reached:
                if code is None:
                    booked.append({"tool": step["tool"], "args": step["args"]})
                    code = "C-%d" % len(booked)
                result = {"code": code}
            if not hits:
                returned.append({"result": result})
                break
            starts += 1
            if kind == "blind":
                returned.append({"unsure": True})
                break
            if kind == "find" and reached:
                returned.append({"result": result})
                break
    print(json.dumps({"returned": returned, "booked": booked, "reads": reads, "starts": starts}, sort_keys=True))
