import json


def on_paper(case):
    proofs, clock, count, said = {}, 0, 0, []

    def row_at(no, when):
        row = dict(case["rows"][no])
        for at, who, change in case["counter"]:
            if who == no and at <= when:
                if change is None:
                    return None
                row.update(change)
        if no in proofs:
            row["proof"] = proofs[no]
        return row

    for no in case["make"]:
        word = "changing"
        for _ in range(case["tries"]):
            before = row_at(no, clock)
            if before is None:
                word = "gone"
                break
            clock += case["takes"][count % len(case["takes"])]
            count += 1
            after = row_at(no, clock)
            if after is None:
                word = "gone"
                break
            if [after["design"], after["words"]] == [before["design"], before["words"]]:
                proofs[no] = before["design"] + ": " + before["words"]
                word = "done"
                break
        said.append(word)
    rows = {no: row_at(no, clock) for no in case["rows"]}
    return {"said": said, "rows": {no: r for no, r in rows.items() if r is not None}, "drawings": count, "waited": 0}


for _ in range(int(input())):
    print(json.dumps(on_paper(json.loads(input())), sort_keys=True))
