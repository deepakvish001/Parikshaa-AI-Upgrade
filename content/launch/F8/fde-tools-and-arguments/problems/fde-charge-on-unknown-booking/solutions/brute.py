import json

GOOD = "abcdefghijklmnopqrstuvwxyz0123456789-"


def pairs(data):
    stack, out = [data], []
    while stack:
        x = stack.pop()
        if type(x) is list:
            stack += x
        elif type(x) is dict:
            for name in x:
                out.append((name, x[name]))
                stack.append(x[name])
    return out


def words(text):
    marked = ""
    for ch in text:
        low = chr(ord(ch) + 32) if "A" <= ch <= "Z" else ch
        marked += low if low in GOOD else " "
    return marked.split()


for _ in range(int(input())):
    case = json.loads(input())
    out = []
    for field in sorted(case["args"]):
        if field[-3:] != "_id":
            continue
        value, known, said = case["args"][field], [], False
        for m in case["history"]:
            if m["from"] == "guest" and value.lower() in words(m["text"]):
                said = True
            if m["from"] == "tool" and m["ok"] is True:
                for name, x in pairs(m["data"]):
                    if name == field and type(x) is str and x not in known:
                        known.append(x)
        if not said and value not in known:
            out.append({"field": field, "value": value, "seen": sorted(known)})
    print(json.dumps(out, sort_keys=True))
