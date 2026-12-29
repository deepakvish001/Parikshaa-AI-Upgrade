import json


def read(data):
    texts, ended = {}, set()
    last = data.rfind(b"\n")
    for row in data[:last + 1].decode("utf-8").split("\n"):
        if row != "":
            event = json.loads(row)
            texts.setdefault(event["part"], []).append(event.get("text"))
            if "end" in event:
                ended.add(event["part"])
    return {k: [x for x in v if x is not None] for k, v in texts.items()}, ended


for _ in range(int(input())):
    case = json.loads(input())
    data = "".join(("" if x is None else json.dumps(x, ensure_ascii=False)) + "\n" for x in case["lines"]).encode("utf-8")
    data = data[:len(data) - case["lost"]]
    shown, before = [], {}
    for end in case["cuts"] + [len(data)]:
        now, ended = read(data[:end])
        shown.append({k: "".join(v[len(before.get(k, [])):]) for k, v in now.items() if len(v) > len(before.get(k, []))})
        before = now
    end = {"parts": {k: "".join(v) for k, v in now.items()}, "unfinished": sorted(set(now) - ended)}
    print(json.dumps({"shown": shown, "end": end}, sort_keys=True))
