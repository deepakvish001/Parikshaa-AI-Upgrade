import json


def plain(text):
    out = []
    for ch in text:
        if ch.isspace():
            if out and out[-1] != " ":
                out.append(" ")
        else:
            out.extend(ch.lower())
    while out and out[-1] == " ":
        out.pop()
    return out


for _ in range(int(input())):
    case = json.loads(input())
    said = plain(case["message"])
    unknown = [list(w) for w in ("", "unknown", "n/a", "not given")]
    request = {name: None for name in case["required"]}
    for name, got in case["answer"].items():
        value, quote = got["value"], got["quote"]
        request[name] = None
        if value is None or quote is None or (type(value) is str and plain(value) in unknown):
            continue
        q = plain(quote)
        if len(q) == 0:
            continue
        for i in range(len(said) - len(q) + 1):
            if said[i:i + len(q)] == q:
                request[name] = value
                break
    ask = [name for name in case["required"] if request[name] is None]
    print(json.dumps({"request": request, "ask": ask}, sort_keys=True))
