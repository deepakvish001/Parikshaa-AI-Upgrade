import json
import re

PRIVATE = ["name", "phone", "email", "pan", "token", "key"]


def clean(text):
    out, run = "", ""
    for ch in text + "\n":
        if ch in "0123456789":
            run += ch
            continue
        out += ("***" if len(run) > 9 else run) + ch
        run = ""
    return out[:-1]


def body_of(text):
    if text is None:
        return None
    try:
        box = [json.loads(text)]
    except ValueError:
        box = [0]
    if type(box[0]) not in (dict, list):
        return "<" + str(len(text.encode())) + " bytes>"
    todo = [(box, 0)]
    while todo:
        holder, at = todo.pop()
        value = holder[at]
        if type(holder) is dict and at.lower() in PRIVATE:
            if value is not None:
                holder[at] = "***"
        elif type(value) is str:
            holder[at] = clean(value)
        elif type(value) is dict:
            todo += [(value, k) for k in value]
        elif type(value) is list:
            todo += [(value, i) for i in range(len(value))]
    return box[0]


for _ in range(int(input())):
    r = json.loads(input())
    url = re.sub(r"(?i)([?&](?:%s)=)[^&]*" % "|".join(PRIVATE), r"\1***", r["url"])
    headers = []
    for name, value in r["headers"]:
        if name.lower() == "authorization":
            value = value.split()[0] + " ***" if len(value.split()) > 1 else "***"
        if name.lower() in ("cookie", "x-api-key"):
            value = "***"
        headers.append([name, value])
    print(json.dumps({"method": r["method"], "url": url, "headers": headers, "body": body_of(r["body"])}, sort_keys=True))
