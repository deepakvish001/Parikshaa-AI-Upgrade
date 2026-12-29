import json


def read_reply(status, body):
    if status != 200:
        return {"problem": "HTTP %d" % status}
    data = json.loads(body)
    errors = data.get("errors") or []
    refused = str(data.get("success")).lower() == "false"
    if refused or "errors" in data:
        text = "; ".join(e["message"] for e in errors)
        return {"problem": text or "refused without a reason"}
    if data.get("enquiry_id") is None:
        return {"problem": "no enquiry number"}
    return {"saved": data["enquiry_id"]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_reply(case["status"], case["body"]), sort_keys=True))


main()
