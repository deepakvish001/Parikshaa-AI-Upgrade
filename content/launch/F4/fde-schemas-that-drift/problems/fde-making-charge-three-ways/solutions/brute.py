import json


def work(case):
    clean = {}
    for col, cell in case["row"].items():
        if cell is not None and cell.strip() != "":
            clean[col] = cell.strip()
    record, got_default, nothing = {}, [], []
    for field in case["mapping"]:
        marks = []
        for choice in field["choices"]:
            failed = 0
            for cond in choice.get("when", []):
                here = cond["column"] in clean
                if "filled" in cond:
                    failed += here != cond["filled"]
                elif not here:
                    failed += 1
                else:
                    failed += sum(clean[cond["column"]].upper() == x.upper() for x in cond["is"]) == 0
            marks.append(failed == 0)
        answer = []
        if True in marks:
            choice = field["choices"][marks.index(True)]
            if "value" in choice:
                answer = [choice["value"]]
            elif choice["take"] in clean:
                answer = [clean[choice["take"]]]
        if answer:
            record[field["to"]] = answer[0]
        elif "default" in field:
            record[field["to"]] = field["default"]
            got_default.append(field["to"])
        else:
            nothing.append(field["to"])
    return {"record": record, "defaulted": got_default, "unfilled": nothing}


for _ in range(int(input())):
    print(json.dumps(work(json.loads(input())), sort_keys=True))
