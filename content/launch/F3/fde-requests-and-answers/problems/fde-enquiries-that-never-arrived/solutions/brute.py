import json


def judge(status, body):
    if status != 200:
        return {"problem": "HTTP %d" % status}
    data = json.loads(body)
    found = []
    number = data["enquiry_id"] if "enquiry_id" in data else None
    if number is None:
        found.append((3, "no enquiry number"))
    texts = []
    if "errors" in data and data["errors"] is not None:
        for e in data["errors"]:
            texts.append(e["message"])
    flag = json.dumps(data.get("success", True)).strip('"').lower()
    if texts:
        found.append((1, "; ".join(texts)))
    elif flag == "false":
        found.append((2, "refused without a reason"))
    return {"problem": min(found)[1]} if found else {"saved": number}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(judge(case["status"], case["body"]), sort_keys=True))
