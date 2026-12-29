import json


def rules_today(passages, day):
    aside, holds, newest = {}, [], {}
    for place, p in enumerate(passages):
        if p["starts"] > day:
            aside[p["id"]] = "not yet"
        elif p["ends"] is not None and p["ends"] < day:
            aside[p["id"]] = "over"
        else:
            holds.append(p)
            if p["topic"] is not None:
                mine = (p["issued"], p["starts"], place)
                newest[p["topic"]] = max(newest.get(p["topic"], mine), mine)
    use = []
    for p in holds:
        if p["topic"] is not None and passages[newest[p["topic"]][2]] is not p:
            aside[p["id"]] = "older"
        elif p["text"] is None:
            aside[p["id"]] = "taken back"
        else:
            use.append(p["id"])
    return {"use": use, "aside": aside}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(rules_today(case["passages"], case["day"]), sort_keys=True))


main()
