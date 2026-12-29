import json


def vector(text):
    return "%d:%s" % (len(text), text[-6:])


for _ in range(int(input())):
    case = json.loads(input())
    tonight = [dict(p, manual=m) for m, parts in case["tonight"].items() if parts is not None for p in parts]
    put, pages, deleted, end, paid = [], [], [], {}, []
    for p in tonight:
        old = [q for q in case["index"] if q["id"] == p["id"]]
        end[p["id"]] = [p["manual"], p["page"], vector(p["text"])]
        if not old or old[0]["text"] != p["text"]:
            put.append(p["id"])
            if p["text"] not in paid:
                paid.append(p["text"])
        elif old[0]["page"] != p["page"]:
            pages.append(p["id"])
    for q in case["index"]:
        if q["manual"] in case["tonight"] and case["tonight"][q["manual"]] is None:
            end[q["id"]] = [q["manual"], q["page"], vector(q["text"])]
        elif q["id"] not in end:
            deleted.append(q["id"])
    calls = len(paid) // case["batch"] + (len(paid) % case["batch"] > 0)
    print(json.dumps({"calls": calls, "texts": len(paid), "put": sorted(put), "set_page": sorted(pages), "deleted": sorted(deleted), "index": end}, sort_keys=True))
