import json

for _ in range(int(input())):
    pairs = json.loads(input())["headers"]
    out = {}
    for name, _value in pairs:
        same = [v.strip(" \t") for k, v in pairs if k.lower() == name.lower()]
        low = name.lower()
        if low == "set-cookie":
            out[low] = same
        elif low in ("content-type", "content-length", "retry-after"):
            out[low] = same[0]
        else:
            text = same[0]
            for v in same[1:]:
                text += ", " + v
            out[low] = text
    print(json.dumps(out, sort_keys=True))
