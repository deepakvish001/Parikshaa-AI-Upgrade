import json


def turns_of(log):
    rest, line_up = list(log), []
    while rest:
        first = 0
        for i in range(len(rest)):
            if rest[i]["at"] < rest[first]["at"]:
                first = i
        e = rest.pop(first)
        if e["who"] != "note" and e["text"].split():
            line_up.append(e)
    while line_up and line_up[0]["who"] != "guest":
        line_up.pop(0)
    if not line_up or line_up[-1]["who"] != "guest":
        return []
    out, i = [], 0
    while i < len(line_up):
        guest, j, texts = line_up[i]["who"] == "guest", i, []
        while j < len(line_up) and (line_up[j]["who"] == "guest") == guest:
            texts.append({"staff": "(staff) "}.get(line_up[j]["who"], "") + line_up[j]["text"])
            j += 1
        out.append({"role": "user" if guest else "assistant", "content": "\n".join(texts)})
        i = j
    return out


for _ in range(int(input())):
    print(json.dumps(turns_of(json.loads(input())), sort_keys=True))
