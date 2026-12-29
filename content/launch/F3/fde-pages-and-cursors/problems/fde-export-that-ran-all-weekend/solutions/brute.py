import json


def walk(case):
    pages = case["pages"]
    place = next(i for i, p in enumerate(pages) if p["at"] is None)
    passed = [place]
    while True:
        target = pages[passed[-1]]["next"]
        if target is None:
            ended = "done"
            break
        place = next(i for i, p in enumerate(pages) if p["at"] is not None and p["at"] == target)
        if passed.count(place) > 0:
            ended = "loop"
            break
        passed.append(place)
    if len(passed) > case["most"]:
        passed, ended = passed[:case["most"]], "limit"
    nos = []
    for i in passed:
        nos += [row["no"] for row in pages[i]["rows"]]
    kept = [no for k, no in enumerate(nos) if nos.index(no) == k]
    return {"calls": len(passed), "ended": ended, "nos": kept}


for _ in range(int(input())):
    print(json.dumps(walk(json.loads(input())), sort_keys=True))
